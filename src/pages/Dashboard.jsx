import { useEffect, useState } from "react";
import api from "../api/axios";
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

  console.log("HR DATA", hrData);
  console.log("HRV DATA", hrvData);
  console.log("STEPS DATA", stepsData);

  return (
    <div className="p-6 space-y-10">
      <h2 className="text-2xl font-bold">
        Health Dashboard (Last 7 Days)
      </h2>

     
      <div className="w-full h-[250px]">
        <h3 className="font-semibold mb-2">Heart Rate (Avg per day)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={hrData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      
      <div className="w-full h-[250px]">
        <h3 className="font-semibold mb-2">HRV (Avg per day)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={hrvData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      
      <div className="w-full h-[250px]">
        <h3 className="font-semibold mb-2">Steps (Total per day)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={stepsData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
