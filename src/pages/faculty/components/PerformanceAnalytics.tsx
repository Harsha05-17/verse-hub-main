import React from 'react';
// @ts-expect-error ChartContainer is not yet exported from the shared chart module.
import { ChartContainer } from '@/components/ui/chart';
import { LineChart as ReLineChart, CartesianGrid, XAxis, YAxis, Tooltip, Line } from 'recharts';

interface PerformanceAnalyticsProps {
  attendanceTrend: { month: string; attendance: number; deptAvg: number }[];
}

const PerformanceAnalytics: React.FC<PerformanceAnalyticsProps> = ({ attendanceTrend }) => (
  <div className="shadow-lg">
    <div className="font-bold text-lg mb-2">Performance Analytics</div>
    <ChartContainer
      config={{ attendance: { color: '#2563eb', label: 'Your Attendance %' }, deptAvg: { color: '#f59e42', label: 'Dept Avg %' } }}
      style={{ height: 192 }}
    >
      <ReLineChart data={attendanceTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis allowDecimals={false} domain={[0, 100]} />
        <Tooltip formatter={(value, name) => [`${value}%`, name === 'attendance' ? 'You' : 'Dept Avg']} />
        <Line type="monotone" dataKey="attendance" stroke="#2563eb" strokeWidth={2} dot={true} isAnimationActive name="You" />
        <Line type="monotone" dataKey="deptAvg" stroke="#f59e42" strokeWidth={2} dot={true} isAnimationActive name="Dept Avg" />
      </ReLineChart>
    </ChartContainer>
  </div>
);

export default PerformanceAnalytics;
