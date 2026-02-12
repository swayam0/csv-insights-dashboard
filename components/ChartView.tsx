"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Cell
} from "recharts"

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

interface ChartDataPoint {
  name: string;
  value: number;
}

export default function ChartView({ data, column }: { data: Record<string, unknown>[], column: string }) {
  if (!data || !column) return null

  const chartData: ChartDataPoint[] = data
    .map((row, index) => ({
      name: String(row[Object.keys(row)[0]]) || `Row ${index + 1}`,
      value: parseFloat(row[column] as string),
    }))
    .filter((item) => !isNaN(item.value))
    .slice(0, 10);

  if (chartData.length === 0) {
    return (
      <div className="mt-6 p-8 border rounded-xl bg-gray-50 text-center">
        <p className="text-gray-500">No numeric data available for this column.</p>
      </div>
    );
  }

  return (
    <div className="mt-6 p-6 border rounded-xl shadow-sm bg-white">
      <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Top 10 Values - {column}</h3>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              cursor={{ fill: '#f8fafc' }}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {chartData.map((_entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
