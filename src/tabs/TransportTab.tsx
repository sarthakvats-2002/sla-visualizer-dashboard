import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import DataTable, { Column } from '../components/DataTable';
import StatCard from '../components/StatCard';
import { Truck, TrendingDown, Zap, Activity } from 'lucide-react';
import type { TransportData } from '../types';

interface TransportTabProps {
  data: TransportData[];
}

const TransportTab: React.FC<TransportTabProps> = ({ data }) => {
  // Calculate statistics
  const totalRoutes = data.length;
  const totalVolume = data.reduce((acc, d) => acc + d.volume, 0);
  const avgBufferGap = data.reduce((acc, d) => acc + d.bufferGap, 0) / data.length;
  const highImpactRoutes = data.filter(d => d.impactScore > 100).length;

  // Prepare chart data - top 10 by impact score
  const chartData = [...data]
    .sort((a, b) => b.impactScore - a.impactScore)
    .slice(0, 10)
    .map(d => ({
      route: `${d.fromHub.split('_')[0]} → ${d.toHub.split('_')[0]}`,
      bufferGap: d.bufferGap,
      impactScore: d.impactScore,
    }));

  const columns: Column<TransportData>[] = [
    {
      key: 'fromHub',
      header: 'From Facility',
      width: 'w-40',
      render: (value) => <span className="font-semibold text-slate-800">{value}</span>
    },
    {
      key: 'toHub',
      header: 'To Facility',
      width: 'w-40',
      render: (value) => <span className="font-semibold text-slate-800">{value}</span>
    },
    {
      key: 'volume',
      header: 'Volume',
      render: (value) => <span className="text-slate-600">{value.toLocaleString()}</span>,
    },
    {
      key: 'configSla',
      header: 'Config SLA',
      render: (value) => <span className="font-mono text-slate-500">{value}d</span>,
    },
    {
      key: 'p95',
      header: 'Actual P95',
      render: (value) => <span className="font-mono font-bold text-green-600">{value}d</span>,
    },
    {
      key: 'p99',
      header: 'Actual P99',
      render: (value) => <span className="font-mono text-slate-600">{value}d</span>,
    },
    {
      key: 'bufferGap',
      header: 'Buffer Gap',
      render: (value) => (
        <span className={`font-bold ${value > 0.5 ? 'text-red-600' : 'text-slate-400'}`}>
          {value}d
        </span>
      ),
    },
    {
      key: 'suggestedSla',
      header: 'Suggested',
      render: (value) => <span className="font-bold text-primary-600">{value}d</span>,
    },
    {
      key: 'impactScore',
      header: 'Impact Score',
      render: (value) => (
        <div className="flex items-center gap-2">
          <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary-500" 
              style={{ width: `${Math.min(100, (value / 200) * 100)}%` }}
            ></div>
          </div>
          <span className="text-xs font-bold text-slate-700">{value}</span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Priority',
      render: (value) => {
        const colors = {
          'High Impact': 'bg-red-100 text-red-700 border-red-200',
          'Medium Impact': 'bg-yellow-100 text-yellow-700 border-yellow-200',
          'Low Impact': 'bg-slate-100 text-slate-600 border-slate-200'
        };
        return (
          <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${colors[value as keyof typeof colors] || colors['Low Impact']}`}>
            {value}
          </span>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Routes"
          value={totalRoutes}
          icon={Truck}
          color="primary"
        />
        <StatCard
          title="Total Volume"
          value={totalVolume.toLocaleString()}
          icon={Activity}
          color="success"
        />
        <StatCard
          title="Avg Buffer Gap"
          value={`${avgBufferGap.toFixed(1)}d`}
          subtitle="Potential to optimize"
          icon={TrendingDown}
          color="warning"
        />
        <StatCard
          title="High Impact Routes"
          value={highImpactRoutes}
          subtitle="Priority items"
          icon={Zap}
          color="danger"
        />
      </div>

      {/* Chart */}
      <div className="glassmorphism rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          Top 10 Routes by Impact Score
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis
              dataKey="route"
              stroke="#94a3b8"
              fontSize={12}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#f1f5f9',
              }}
              formatter={(value: any, name: string) => {
                if (name === 'bufferGap') return [`${value}d`, 'Buffer Gap'];
                if (name === 'impactScore') return [value, 'Impact Score'];
                return [value, name];
              }}
            />
            <Legend />
            <Bar dataKey="impactScore" fill="#3b82f6" name="Impact Score" />
            <Bar dataKey="bufferGap" fill="#ef4444" name="Buffer Gap (days)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Data Table */}
      <div className="glassmorphism rounded-lg p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white">
            Transport Lane Analysis
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Sorted by Impact Score (highest first). Buffer Gap = Config SLA - Actual P95.
          </p>
        </div>
        <DataTable
          data={data}
          columns={columns}
          searchKeys={['fromHub', 'toHub']}
          defaultSortKey="impactScore"
          highlightDiff
        />
      </div>
    </div>
  );
};

export default TransportTab;
