import React from 'react';
import { Activity, Upload, TrendingUp } from 'lucide-react';

interface HeaderProps {
  onUpload: () => void;
}

const Header: React.FC<HeaderProps> = ({ onUpload }) => {
  return (
    <header className="glassmorphism border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-[1800px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-purple-500 rounded-lg blur-lg opacity-50"></div>
              <div className="relative bg-gradient-to-r from-primary-600 to-purple-600 p-3 rounded-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">
                SLA Visualizer
              </h1>
              <p className="text-sm text-slate-400">
                Intelligent Delivery Analytics Platform
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="hidden md:flex items-center gap-6">
            <div className="text-right">
              <div className="text-xs text-slate-400 uppercase tracking-wider">
                Network Accuracy
              </div>
              <div className="text-xl font-bold text-success-400">92.3%</div>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div className="text-right">
              <div className="text-xs text-slate-400 uppercase tracking-wider">
                Active Routes
              </div>
              <div className="text-xl font-bold text-primary-400">127</div>
            </div>
          </div>

          {/* Upload Button */}
          <button
            onClick={onUpload}
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-primary-600 to-purple-600 hover:from-primary-500 hover:to-purple-500 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/50 hover:scale-105"
          >
            <Upload className="w-4 h-4" />
            Upload Data
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

