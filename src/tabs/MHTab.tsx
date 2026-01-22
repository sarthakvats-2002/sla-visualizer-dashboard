import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import DataTable, { Column } from '../components/DataTable';
import StatCard from '../components/StatCard';
import { Building2, TrendingDown, Zap, Activity } from 'lucide-react';
import type { MHData } from '../types';

interface MHTabProps {
  data: MHData[];
}

const MHTab: React.FC<MHTabProps> = ({ data }) => {
  // Calculate statistics
  const totalHubs = new Set(data.map(d => d.hubCode)).size;
  const totalVolume = data.reduce((acc, d) => acc + d.volume, 0);
  const avgBufferGap = data.reduce((acc, d) => acc + d.bufferGap, 0) / data.length;
  const highImpactProcesses = data.filter(d => d.impactScore > 150).length;

  // Prepare chart data - top 10 by impact score
  const chartData = [...data]
    .sort((a, b) => b.impactScore - a.impactScore)
    .slice(0, 10)
    .map(d => ({
      hub: `${d.hubCode.split('_')[0]} ${d.processStep}`,
      bufferGap: d.bufferGap,
      impactScore: d.impactScore,
    }));

  const columns: Column<MHData>[] = [
    {
      key: 'hubCode',
      header: 'Hub Code',
      width: 'w-40',
      render: (value) => <span className="font-semibold text-slate-800">{value}</span>
    },
    {
      key: 'processStep',
      header: 'Process Step',
      width: 'w-36',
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
        <span className={`font-bold ${value > 0.3 ? 'text-red-600' : 'text-slate-400'}`}>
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
              style={{ width: `${Math.min(100, (value / 300) * 100)}%` }}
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
          title="Mother Hubs"
          value={totalHubs}
          icon={Building2}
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
          title="High Impact Items"
          value={highImpactProcesses}
          subtitle="Priority processes"
          icon={Zap}
          color="danger"
        />
      </div>

      {/* Chart */}
      <div className="glassmorphism rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          Top 10 Processes by Impact Score
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis
              dataKey="hub"
              stroke="#94a3b8"
              fontSize={12}
              angle={-45}
              textAnchor="end"
              height={100}
            />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#f1f5f9',
              }}
            />
            <Legend />
            <Bar dataKey="impactScore" fill="#8b5cf6" name="Impact Score" />
            <Bar dataKey="bufferGap" fill="#ef4444" name="Buffer Gap (days)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Data Table */}
      <div className="glassmorphism rounded-lg p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white">
            Mother Hub Process Analysis
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Sorted by Impact Score. Shows Resortation and Crossdocking processes.
          </p>
        </div>
        <DataTable
          data={data}
          columns={columns}
          searchKeys={['hubCode', 'processStep']}
          defaultSortKey="impactScore"
          highlightDiff
        />
      </div>
    </div>
  );
};

export default MHTab;
