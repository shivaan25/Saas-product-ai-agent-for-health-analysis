import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function StepsChart({ data }) {
  return (
    <div className="bg-white p-4 shadow rounded-xl h-64">
      <h3 className="font-semibold mb-2">Daily Steps</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="steps" fill="#f59e0b" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
