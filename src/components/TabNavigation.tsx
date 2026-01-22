import React from 'react';
import { Truck, Building2, Package, Home } from 'lucide-react';

interface Tab {
  id: string;
  name: string;
  icon: keyof typeof icons;
}

const icons = {
  Truck,
  Building2,
  Package,
  Home,
};

interface TabNavigationProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({
  tabs,
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="glassmorphism border-b border-white/10">
      <div className="max-w-[1800px] mx-auto px-6">
        <div className="flex gap-2">
          {tabs.map((tab) => {
            const Icon = icons[tab.icon];
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`
                  relative flex items-center gap-2 px-6 py-4 font-medium transition-all duration-300
                  ${
                    isActive
                      ? 'text-primary-400'
                      : 'text-slate-400 hover:text-slate-200'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.name}</span>

                {/* Active indicator */}
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 to-purple-500 animate-slide-up"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TabNavigation;

