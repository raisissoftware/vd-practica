"use client";

import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

interface BarChartComponentProps {
  data: {
    subject: string;
    A: number;
    fullMark: number;
  }[];
}

export function BarChartComponent({ data }: BarChartComponentProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart 
        data={data} 
        layout="vertical" 
        margin={{ top: 20, right: 30, left: 40, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#F1E8DA" horizontal={false} />
        <XAxis 
          type="number" 
          domain={[0, 100]} 
          tick={{ fill: '#6C665F', fontSize: 12 }} 
          stroke="#F1E8DA"
        />
        <YAxis 
          dataKey="subject" 
          type="category" 
          tick={{ fill: '#3B352F', fontSize: 12, fontWeight: 600 }}
          width={150}
          stroke="#F1E8DA"
        />
        <Tooltip 
          cursor={{ fill: '#FFF9F1' }}
          contentStyle={{ 
            borderRadius: '12px', 
            border: '1px solid #F1E8DA',
            backgroundColor: '#fff',
            color: '#3B352F',
            boxShadow: '0 4px 12px rgba(59, 53, 47, 0.05)'
          }}
          formatter={(value: number) => [`${value}%`, 'Scor']}
        />
        <Bar 
          dataKey="A" 
          name="Scor"
          fill="#7FA34A" 
          radius={[0, 4, 4, 0]}
          barSize={24}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
