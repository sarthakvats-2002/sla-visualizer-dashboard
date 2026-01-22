import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import DataTable, { Column } from '../components/DataTable';
import StatCard from '../components/StatCard';
import { Home, AlertTriangle, TrendingDown, Zap } from 'lucide-react';
import type { DHData } from '../types';

interface DHTabProps {
  data: DHData[];
}

const DHTab: React.FC<DHTabProps> = ({ data }) => {
  // Calculate statistics
  const totalHubs = new Set(data.map(d => d.hubCode)).size;
  const criticalHubs = data.filter(d => d.utilizationPercentage > 100).length;
  const avgUtilization = data.reduce((acc, d) => acc + d.utilizationPercentage, 0) / data.length;
  const avgBufferGap = data.reduce((acc, d) => acc + d.bufferGap, 0) / data.length;

  // Status distribution for pie chart
  const highImpact = data.filter(d => d.impactScore > 120).length;
  const mediumImpact = data.filter(d => d.impactScore > 60 && d.impactScore <= 120).length;
  const lowImpact = data.filter(d => d.impactScore <= 60).length;
  
  const statusData = [
    { name: 'High Impact', value: highImpact, color: '#ef4444' },
    { name: 'Medium Impact', value: mediumImpact, color: '#f59e0b' },
    { name: 'Low Impact', value: lowImpact, color: '#22c55e' },
  ].filter(item => item.value > 0);

  // Capacity utilization chart - top 10
  const capacityData = [...data]
    .sort((a, b) => b.utilizationPercentage - a.utilizationPercentage)
    .slice(0, 10)
    .map(d => ({
      hub: d.hubCode.split('_')[0],
      utilization: d.utilizationPercentage,
      impactScore: d.impactScore,
    }));

  const columns: Column<DHData>[] = [
    {
      key: 'hubCode',
      header: 'Hub Code',
      width: 'w-40',
      render: (value) => <span className="font-semibold text-slate-800">{value}</span>
    },
    {
      key: 'timeSlot',
      header: 'Time Slot',
      width: 'w-32',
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
      key: 'utilizationPercentage',
      header: 'Utilization',
      render: (value) => (
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-slate-200 rounded-full h-2 overflow-hidden">
            <div
              className={`h-full ${
                value > 100
                  ? 'bg-danger-500'
                  : value > 85
                  ? 'bg-warning-500'
                  : 'bg-success-500'
              }`}
              style={{ width: `${Math.min(value, 100)}%` }}
            ></div>
          </div>
          <span className="font-semibold w-12 text-sm">{value}%</span>
        </div>
      ),
    },
    {
      key: 'impactScore',
      header: 'Impact Score',
      render: (value) => (
        <div className="flex items-center gap-2">
          <div className="w-12 h-2 bg-slate-200 rounded-full overflow-hidden">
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
      header: 'Status',
      render: (value) => {
        const colors = {
          'Critical': 'bg-red-100 text-red-700 border-red-200',
          'Warning': 'bg-yellow-100 text-yellow-700 border-yellow-200',
          'High Impact': 'bg-red-100 text-red-700 border-red-200',
          'Medium Impact': 'bg-yellow-100 text-yellow-700 border-yellow-200',
          'Low Impact': 'bg-slate-100 text-slate-600 border-slate-200',
          'Normal': 'bg-green-100 text-green-700 border-green-200'
        };
        return (
          <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${colors[value as keyof typeof colors] || colors['Normal']}`}>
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
          title="Delivery Hubs"
          value={totalHubs}
          icon={Home}
          color="primary"
        />
        <StatCard
          title="Avg Utilization"
          value={`${avgUtilization.toFixed(1)}%`}
          icon={AlertTriangle}
          color={avgUtilization > 85 ? 'warning' : 'success'}
        />
        <StatCard
          title="Avg Buffer Gap"
          value={`${avgBufferGap.toFixed(1)}d`}
          subtitle="Potential to optimize"
          icon={TrendingDown}
          color="warning"
        />
        <StatCard
          title="Over Capacity"
          value={criticalHubs}
          subtitle="Critical hubs"
          icon={Zap}
          color="danger"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Impact Distribution */}
        <div className="glassmorphism rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Impact Score Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Capacity Utilization */}
        <div className="glassmorphism rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Top 10 Hubs by Utilization
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={capacityData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis type="number" stroke="#94a3b8" fontSize={11} />
              <YAxis type="category" dataKey="hub" stroke="#94a3b8" fontSize={11} width={80} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#f1f5f9',
                }}
              />
              <Bar dataKey="utilization" name="Utilization %">
                {capacityData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      entry.utilization > 100
                        ? '#ef4444'
                        : entry.utilization > 85
                        ? '#f59e0b'
                        : '#22c55e'
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Data Table */}
      <div className="glassmorphism rounded-lg p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white">
            Delivery Hub Analysis
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Sorted by Impact Score. Shows capacity utilization and buffer gaps.
          </p>
        </div>
        <DataTable
          data={data}
          columns={columns}
          searchKeys={['hubCode', 'timeSlot']}
          defaultSortKey="impactScore"
          highlightDiff
        />
      </div>
    </div>
  );
};

export default DHTab;
