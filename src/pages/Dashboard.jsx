import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function dailyAverage(data, key) {
  const map = {};

  data.forEach((item) => {
    if (!map[item.date]) {
      map[item.date] = { total: 0, count: 0 };
    }
    map[item.date].total += item[key];
    map[item.date].count += 1;
  });

  return Object.keys(map).map((date) => ({
    date,
    value: Math.round(map[date].total / map[date].count),
  }));
}

function dailyTotal(data, key) {
  const map = {};

  data.forEach((item) => {
    map[item.date] = (map[item.date] || 0) + item[key];
  });

  return Object.keys(map).map((date) => ({
    date,
    value: map[date],
  }));
}

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [aiPlan, setAiPlan] = useState("");
const [aiLoading, setAiLoading] = useState(false);

const navigate = useNavigate();

  useEffect(() => {
    async function fetchSummary() {
      try {
        const res = await api.get("/api/health/summary");
        setSummary(res.data);
      } catch (err) {
        console.error("Failed to load summary", err);
      } finally {
        setLoading(false);
      }
    }

    fetchSummary();
  }, []);
  

  
  if (loading) {
    return <div className="p-6">Loading health data...</div>;
  }

  if (!summary || !summary.hr || !summary.steps) {
    return <div className="p-6">No health data available</div>;
  }

  
  const hrData = dailyAverage(summary.hr, "hr");
  const hrvData = dailyAverage(summary.hrv || [], "hrv");
  const stepsData = dailyTotal(summary.steps, "steps");
  async function generatePlan() {
    try {
      setAiLoading(true);
  
      const res = await api.post("/api/ai/plan", {
        summary, // last 7 days ka data backend ko ja raha hai
      });
  
      setAiPlan(res.data.plan);
    } catch (err) {
      console.error(err);
      alert("AI plan generation failed");
    } finally {
      setAiLoading(false);
    }
  }

  return (
    <div className="p-6 space-y-10">
      <h2 className="text-2xl font-bold">Health Dashboard</h2>
      <button
  onClick={() => navigate("/upload")}
  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
>
  + Upload New Report
</button>
      <div className="h-[250px]">
        <ResponsiveContainer>
          <LineChart data={hrData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line dataKey="value" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="h-[250px]">
        <ResponsiveContainer>
          <BarChart data={stepsData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* AI BUTTON */}
      <div className="mt-10">
        <button
          onClick={generatePlan}
          className="px-6 py-3 bg-black text-white rounded-lg"
        >
          {aiLoading ? "Generating..." : "Generate AI Plan Now"}
        </button>

        {aiPlan && (
          <div className="mt-6 p-4 border whitespace-pre-wrap">
            <h3 className="font-bold mb-2">AI Plan</h3>
            {aiPlan}
          </div>
        )}
      </div>
    </div>
  );
}
