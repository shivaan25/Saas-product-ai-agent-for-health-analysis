function isWithinLast7Days(dateStr) {
    const recordDate = new Date(dateStr);
    const now = new Date();
    const diffDays = (now - recordDate) / (1000 * 60 * 60 * 24);
    return diffDays <= 7;
  }
import path from "path";
import express from "express";
import multer from "multer";
import extract from "extract-zip";
import fs from "fs";
import xml2js from "xml2js";
import auth from "../middleware/authMiddleware.js";
import calculateSummary from "../utils/calculateSummary.js";
import sax from "sax";


function parseLast7DaysHealthData(xmlPath) {
  return new Promise((resolve, reject) => {
    const hr = [];
    const hrv = [];
    const steps = [];
    const sleep = [];

    const stream = fs.createReadStream(xmlPath, { encoding: "utf-8" });
    const parser = sax.createStream(true);

    parser.on("opentag", (node) => {
      if (node.name !== "Record") return;

      const type = node.attributes.type;
      const value = Number(node.attributes.value);
      const startDate = node.attributes.startDate;

      if (!startDate || !isWithinLast7Days(startDate)) return;

      const date = startDate.split(" ")[0];
      if (isNaN(value)) return;

      if (type === "HKQuantityTypeIdentifierHeartRate") {
        hr.push({ date, hr: value });
      }

      if (type === "HKQuantityTypeIdentifierHeartRateVariabilitySDNN") {
        hrv.push({ date, hrv: value });
      }

      if (type === "HKQuantityTypeIdentifierStepCount") {
        steps.push({ date, steps: value });
      }

      if (type === "HKCategoryTypeIdentifierSleepAnalysis") {
        sleep.push({ date, sleep: value });
      }
    });

    parser.on("end", () => {
      resolve({ hr, hrv, steps, sleep });
    });

    parser.on("error", reject);

    stream.pipe(parser);
  });
}

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", auth, upload.single("file"), async (req, res) => {
  try {
    const zipPath = path.resolve(req.file.path); // ABSOLUTE ZIP PATH

    // ABSOLUTE extraction directory
    const extractedPath = path.resolve(
      process.cwd(),
      "uploads",
      "extracted",
      req.file.filename
    );

    // ensure folder exists
    fs.mkdirSync(extractedPath, { recursive: true });

    // extract ZIP
    await extract(zipPath, { dir: extractedPath });

    // absolute XML path
    const xmlPath = path.resolve(
      extractedPath,
      "apple_health_export",
      "export.xml"
    );

    if (!fs.existsSync(xmlPath)) {
      return res.status(400).json({ message: "export.xml not found" });
    }

    
    const summary = await parseLast7DaysHealthData(xmlPath);
    await fetch("http://localhost:4000/api/health/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${req.headers.authorization.split(" ")[1]}`,
        },
        body: JSON.stringify(summary),
      });

    res.json({ data: summary });
  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    res.status(500).json({ message: "Failed to parse data" });
  }
});

export default router;
