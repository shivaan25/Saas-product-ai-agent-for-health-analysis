import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function SleepChart({ data }) {
  return (
    <div className="bg-white p-4 shadow rounded-xl h-64">
      <h3 className="font-semibold mb-2">Sleep (Hours)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Area dataKey="sleep" stroke="#7c3aed" fill="#c4b5fd" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
