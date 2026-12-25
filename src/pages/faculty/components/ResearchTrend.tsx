import React from 'react';
// @ts-expect-error ChartContainer is not yet exported from the shared chart module.
import { ChartContainer } from '@/components/ui/chart';
import { LineChart as ReLineChart, CartesianGrid, XAxis, YAxis, Tooltip, Line } from 'recharts';

interface ResearchTrendProps {
  pubTrend: { year: number; publications: number; citations: number }[];
}


const ResearchTrend: React.FC<ResearchTrendProps> = ({ pubTrend }) => (
  <div className="shadow-lg">
    <div className="font-bold text-lg mb-2">Research Output Trend</div>
    <ChartContainer
      config={{ publications: { color: '#22c55e', label: 'Publications' }, citations: { color: '#6366f1', label: 'Citations' } }}
      style={{ height: 192 }}
    >
      <ReLineChart data={pubTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="year" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Line type="monotone" dataKey="publications" stroke="#22c55e" strokeWidth={2} dot={true} isAnimationActive name="Publications" />
        <Line type="monotone" dataKey="citations" stroke="#6366f1" strokeWidth={2} dot={true} isAnimationActive name="Citations" />
      </ReLineChart>
    </ChartContainer>
  </div>
);

export default ResearchTrend;
