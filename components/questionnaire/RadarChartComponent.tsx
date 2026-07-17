"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from "recharts";

interface RadarChartComponentProps {
  data: {
    subject: string;
    A: number;
    fullMark: number;
  }[];
}

export function RadarChartComponent({ data }: RadarChartComponentProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
        <PolarGrid stroke="#F1E8DA" />
        <PolarAngleAxis 
          dataKey="subject" 
          tick={{ fill: '#6C665F', fontSize: 12, fontWeight: 600 }}
        />
        <PolarRadiusAxis 
          angle={30} 
          domain={[0, 100]} 
          tick={{ fill: '#6C665F', fontSize: 10 }}
        />
        <Tooltip 
          contentStyle={{ 
            borderRadius: '16px', 
            border: '1px solid #F1E8DA',
            backgroundColor: '#FFF9F1',
            color: '#3B352F',
            boxShadow: '0 4px 12px rgba(59, 53, 47, 0.05)'
          }}
        />
        <Radar
          name="Benchmark Ideal"
          dataKey="fullMark"
          stroke="#F1E8DA"
          fill="#FFF3D6"
          fillOpacity={0.15}
          isAnimationActive={false}
        />
        <Radar
          name="Scor (%)"
          dataKey="A"
          stroke="#7FA34A"
          fill="#7FA34A"
          fillOpacity={0.25}
          dot={{ r: 4, fill: "#7FA34A" }}
          activeDot={{ r: 6 }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
