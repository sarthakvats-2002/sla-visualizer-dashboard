import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    label: string;
  };
  color?: 'primary' | 'success' | 'warning' | 'danger';
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color = 'primary',
}) => {
  const colorClasses = {
    primary: 'from-primary-600 to-purple-600',
    success: 'from-success-600 to-green-600',
    warning: 'from-warning-600 to-orange-600',
    danger: 'from-danger-600 to-red-600',
  };

  return (
    <div className="glassmorphism rounded-lg p-6 card-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm text-slate-400 font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-white">{value}</h3>
          {subtitle && (
            <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
          )}
        </div>
        <div className="relative">
          <div
            className={`absolute inset-0 bg-gradient-to-r ${colorClasses[color]} rounded-lg blur-lg opacity-50`}
          ></div>
          <div
            className={`relative bg-gradient-to-r ${colorClasses[color]} p-3 rounded-lg`}
          >
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {trend && (
        <div className="flex items-center gap-2 pt-4 border-t border-slate-700">
          <span
            className={`text-sm font-semibold ${
              trend.value >= 0 ? 'text-success-400' : 'text-danger-400'
            }`}
          >
            {trend.value >= 0 ? '+' : ''}
            {trend.value}%
          </span>
          <span className="text-sm text-slate-400">{trend.label}</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;

