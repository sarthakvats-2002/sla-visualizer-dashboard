import React from 'react';
import {
  AlertTriangle,
  AlertCircle,
  Info,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Activity,
  Package,
} from 'lucide-react';
import type { Insight } from '../types';

interface InsightsPanelProps {
  insights: Insight[];
}

const InsightsPanel: React.FC<InsightsPanelProps> = ({ insights }) => {
  const getIcon = (type: Insight['type']) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className="w-5 h-5" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5" />;
      case 'info':
        return <Info className="w-5 h-5" />;
      case 'success':
        return <CheckCircle className="w-5 h-5" />;
    }
  };

  const getColors = (type: Insight['type']) => {
    switch (type) {
      case 'critical':
        return {
          bg: 'bg-danger-500/10',
          border: 'border-danger-500/50',
          text: 'text-danger-400',
          icon: 'text-danger-500',
        };
      case 'warning':
        return {
          bg: 'bg-warning-500/10',
          border: 'border-warning-500/50',
          text: 'text-warning-400',
          icon: 'text-warning-500',
        };
      case 'info':
        return {
          bg: 'bg-primary-500/10',
          border: 'border-primary-500/50',
          text: 'text-primary-400',
          icon: 'text-primary-500',
        };
      case 'success':
        return {
          bg: 'bg-success-500/10',
          border: 'border-success-500/50',
          text: 'text-success-400',
          icon: 'text-success-500',
        };
    }
  };

  const getCategoryIcon = (category: Insight['category']) => {
    switch (category) {
      case 'overestimation':
        return <TrendingDown className="w-4 h-4" />;
      case 'underestimation':
        return <TrendingUp className="w-4 h-4" />;
      case 'capacity':
        return <Package className="w-4 h-4" />;
      case 'performance':
        return <Activity className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-6">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg blur-md opacity-50"></div>
          <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-lg">
            <Activity className="w-5 h-5 text-white" />
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">AI-Powered Insights</h2>
          <p className="text-sm text-slate-400">
            Real-time analysis of your logistics network
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {insights.map((insight) => {
          const colors = getColors(insight.type);

          return (
            <div
              key={insight.id}
              className={`${colors.bg} ${colors.border} border rounded-lg p-4 transition-all duration-300 hover:scale-[1.02] card-hover`}
            >
              {/* Header */}
              <div className="flex items-start gap-3 mb-3">
                <div className={colors.icon}>{getIcon(insight.type)}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`font-semibold ${colors.text}`}>
                      {insight.title}
                    </h3>
                    <span
                      className={`px-2 py-0.5 text-xs font-medium rounded-full ${colors.bg} ${colors.text} border ${colors.border}`}
                    >
                      {insight.impact.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>

              {/* Metadata */}
              <div className="flex flex-wrap gap-4 mb-3 text-xs">
                <div className="flex items-center gap-1.5 text-slate-400">
                  {getCategoryIcon(insight.category)}
                  <span className="capitalize">{insight.category}</span>
                </div>
                <div className="text-slate-400">
                  <span className="font-medium text-slate-300">
                    {insight.metric}:
                  </span>{' '}
                  {insight.value}
                </div>
                <div className="text-slate-400">
                  <span className="font-medium text-slate-300">Entity:</span>{' '}
                  {insight.affectedEntity}
                </div>
              </div>

              {/* Recommendation */}
              {insight.recommendation && (
                <div className="pt-3 border-t border-slate-700">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary-400 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-slate-300">
                      <span className="font-semibold text-primary-400">
                        Recommendation:
                      </span>{' '}
                      {insight.recommendation}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InsightsPanel;

