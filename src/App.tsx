import React, { useState, useMemo } from 'react';
import {
  Activity,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Search,
  ArrowRight,
  Info,
  Truck,
  Building2,
  RefreshCcw,
  Zap,
  MapPin,
  ChevronRight,
  LayoutDashboard,
  ArrowRightLeft,
  Upload,
  BarChart3,
} from 'lucide-react';
import Papa from 'papaparse';

// Types matching PM's structure
interface DataItem {
  id: number;
  from_id: string;
  to_id: string;
  category: string;
  type: string;
  shipments: number;
  mdm_sla: number;
  p95: number;
  p99: number;
  status: string;
  impactScore?: number;
  bufferGap?: string;
}

// Initial mock data - matching PM's exact structure
const INITIAL_DATA: DataItem[] = [
  // TRANSPORT DATA
  { id: 1, from_id: 'WH_BLR_01', to_id: 'MH_DEL_02', category: 'Transport', type: 'FA (Transit)', shipments: 14500, mdm_sla: 3.5, p95: 2.1, p99: 2.8, status: 'Inaccurate' },
  { id: 2, from_id: 'PH_MUM_04', to_id: 'DH_PUN_01', category: 'Transport', type: 'NFA (Transit)', shipments: 8200, mdm_sla: 2.2, p95: 1.1, p99: 1.6, status: 'Inaccurate' },
  { id: 12, from_id: 'WH_BLR_01', to_id: 'MH_MAA_01', category: 'Transport', type: 'FA (Transit)', shipments: 18000, mdm_sla: 2.5, p95: 1.2, p99: 1.8, status: 'Inaccurate' },
  { id: 13, from_id: 'WH_DEL_05', to_id: 'MH_BOM_03', category: 'Transport', type: 'FA (Transit)', shipments: 21000, mdm_sla: 4.0, p95: 2.8, p99: 3.5, status: 'Inaccurate' },
  { id: 14, from_id: 'PH_HYD_02', to_id: 'DH_BLR_01', category: 'Transport', type: 'NFA (Transit)', shipments: 9500, mdm_sla: 2.0, p95: 0.9, p99: 1.4, status: 'Inaccurate' },
  
  // MOTHERHUB DATA
  { id: 3, from_id: 'DEL_MH_01', to_id: 'Resortation', category: 'Motherhub', type: 'Mother Hub', shipments: 45000, mdm_sla: 1.0, p95: 0.4, p99: 0.7, status: 'Inaccurate' },
  { id: 5, from_id: 'BOM_MH_02', to_id: 'Crossdocking', category: 'Motherhub', type: 'Mother Hub', shipments: 38000, mdm_sla: 0.8, p95: 0.3, p99: 0.6, status: 'Inaccurate' },
  { id: 9, from_id: 'CCU_MH_01', to_id: 'Resortation', category: 'Motherhub', type: 'Mother Hub', shipments: 22000, mdm_sla: 1.2, p95: 0.7, p99: 1.1, status: 'Inaccurate' },
  { id: 15, from_id: 'HYD_MH_03', to_id: 'Crossdocking', category: 'Motherhub', type: 'Mother Hub', shipments: 31000, mdm_sla: 0.9, p95: 0.5, p99: 0.8, status: 'Inaccurate' },
  
  // PH DATA (First Mile)
  { id: 6, from_id: 'HYD_PH_01', to_id: 'Cluster_South', category: 'PH', type: 'Pickup Hub', shipments: 12000, mdm_sla: 1.2, p95: 0.5, p99: 0.9, status: 'Inaccurate' },
  { id: 8, from_id: 'PNQ_PH_04', to_id: 'Industrial_West', category: 'PH', type: 'Pickup Hub', shipments: 9500, mdm_sla: 1.5, p95: 0.8, p99: 1.3, status: 'Inaccurate' },
  { id: 16, from_id: 'BLR_PH_02', to_id: 'Tech_Parks', category: 'PH', type: 'Pickup Hub', shipments: 15000, mdm_sla: 1.0, p95: 0.4, p99: 0.7, status: 'Inaccurate' },
  
  // DH CAPACITY DATA
  { id: 10, from_id: 'MAA_DH_01', to_id: 'Morning_Run', category: 'DH', type: 'Delivery Hub', shipments: 22000, mdm_sla: 2.0, p95: 1.4, p99: 1.9, status: 'High Load' },
  { id: 11, from_id: 'DEL_DH_03', to_id: 'Evening_Slot', category: 'DH', type: 'Delivery Hub', shipments: 31000, mdm_sla: 1.5, p95: 0.9, p99: 1.3, status: 'Inaccurate' },
  { id: 17, from_id: 'BOM_DH_05', to_id: 'Afternoon_Slot', category: 'DH', type: 'Delivery Hub', shipments: 28000, mdm_sla: 1.8, p95: 1.2, p99: 1.6, status: 'Inaccurate' },
];

// Stat Card Component - Modern Design
const StatCard: React.FC<{
  title: string;
  value: string | number;
  icon: React.ElementType;
  color: string;
  trend?: number;
}> = ({ title, value, icon: Icon, color, trend }) => (
  <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-slate-400 text-sm font-medium mb-2">{title}</p>
        <h3 className="text-3xl font-bold text-white mb-2">{value}</h3>
        {trend && (
          <div className="flex items-center text-xs text-emerald-400">
            <TrendingDown className="w-3 h-3 mr-1" />
            <span>{Math.abs(trend)} days potential reduction</span>
          </div>
        )}
      </div>
      <div className={`p-3 rounded-xl ${color} group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
    </div>
  </div>
);

function App() {
  const [data, setData] = useState<DataItem[]>(INITIAL_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [fromFilter, setFromFilter] = useState('');
  const [toFilter, setToFilter] = useState('');
  const [activeTab, setActiveTab] = useState('Transport');
  const [selectedItem, setSelectedItem] = useState<DataItem | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [uploadMode, setUploadMode] = useState(false);

  const tabs = useMemo(
    () => [
      { id: 'Transport', label: 'Transport', icon: Truck, fromLabel: 'From Facility', toLabel: 'To Facility' },
      { id: 'Motherhub', label: 'Mother Hub', icon: Building2, fromLabel: 'Hub Code', toLabel: 'Process Step' },
      { id: 'PH', label: 'Pickup Hub', icon: MapPin, fromLabel: 'Hub Code', toLabel: 'Seller Cluster' },
      { id: 'DH', label: 'Delivery Hub', icon: LayoutDashboard, fromLabel: 'Hub Code', toLabel: 'Time Slot' },
    ],
    []
  );

  const currentTabInfo = useMemo(() => tabs.find((t) => t.id === activeTab), [activeTab, tabs]);

  // Filter and calculate impact - EXACT PM logic
  const filteredData = useMemo(() => {
    return data
      .filter((item) => item.category === activeTab)
      .filter((item) => {
        const search = searchTerm.toLowerCase();
        const matchesGlobal =
          item.from_id?.toLowerCase().includes(search) ||
          item.to_id?.toLowerCase().includes(search) ||
          item.type?.toLowerCase().includes(search);

        const matchesFrom = fromFilter === '' || item.from_id?.toLowerCase().includes(fromFilter.toLowerCase());
        const matchesTo = toFilter === '' || item.to_id?.toLowerCase().includes(toFilter.toLowerCase());

        return matchesGlobal && matchesFrom && matchesTo;
      })
      .map((item) => {
        const gap = item.mdm_sla - item.p95;
        const rawImpact = gap * item.shipments;
        const impactScore = Math.round(rawImpact / 150);
        return { ...item, impactScore, bufferGap: gap.toFixed(1) };
      })
      .sort((a, b) => b.impactScore! - a.impactScore!);
  }, [data, searchTerm, activeTab, fromFilter, toFilter]);

  const handleUpdate = (item: DataItem) => {
    setIsUpdating(true);
    setTimeout(() => {
      setData((prev) =>
        prev.map((d) => (d.id === item.id ? { ...d, status: 'Updated', mdm_sla: d.p95 + 0.1 } : d))
      );
      setIsUpdating(false);
      setSelectedItem(null);
      showNotification(`Master Data Updated for ${item.from_id}`);
    }, 1500);
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // CSV Upload Handler
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      complete: (results) => {
        const uploadedData = results.data.map((row: any, index: number) => ({
          id: data.length + index + 1,
          from_id: row.from_id || row.from_hub,
          to_id: row.to_id || row.to_hub,
          category: row.category,
          type: row.type,
          shipments: parseFloat(row.shipments || row.volume),
          mdm_sla: parseFloat(row.mdm_sla || row.config_sla),
          p95: parseFloat(row.p95 || row.actual_p95),
          p99: parseFloat(row.p99 || row.actual_p99),
          status: 'Inaccurate',
        })).filter(item => item.from_id && item.to_id);

        setData([...data, ...uploadedData]);
        showNotification(`${uploadedData.length} records uploaded successfully!`);
        setUploadMode(false);
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 font-sans text-white">
      {/* Sidebar Navigation - Modern Flipkart Blue */}
      <nav className="fixed left-0 top-0 h-full w-24 bg-gradient-to-b from-[#2874f0] to-[#1e5bc6] flex flex-col items-center py-8 gap-6 z-20 shadow-2xl border-r border-white/10">
        <div className="bg-white p-3 rounded-2xl mb-6 shadow-2xl hover:scale-110 transition-all duration-300 cursor-pointer">
          <svg 
            className="w-10 h-10 text-[#2874f0]" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5"
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
        </div>

        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setFromFilter('');
                setToFilter('');
              }}
              className={`flex flex-col items-center gap-1 w-full py-4 transition-all duration-300 relative ${
                isActive
                  ? 'bg-white/20 text-white scale-110'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              {isActive && <div className="absolute right-0 top-0 bottom-0 w-1 bg-yellow-400 rounded-l-full" />}
              <Icon className="w-7 h-7" />
              <span className="text-[9px] font-bold uppercase tracking-tighter text-center px-1 leading-tight">
                {tab.label}
              </span>
            </button>
          );
        })}

        <div className="mt-auto border-t border-white/10 w-full pt-6 flex flex-col items-center gap-4 text-white/40">
          <button 
            onClick={() => setUploadMode(!uploadMode)}
            className="hover:text-white transition-colors hover:scale-110 duration-300"
          >
            <Upload className="w-5 h-5" />
          </button>
          <BarChart3 className="w-5 h-5 cursor-help hover:text-white transition-colors" />
          <RefreshCcw 
            className="w-5 h-5 cursor-pointer hover:text-white transition-all hover:rotate-180 duration-500"
            onClick={() => setData(INITIAL_DATA)}
          />
        </div>
      </nav>

      {/* Main Content */}
      <main className="ml-24 p-8 max-w-[1600px] mx-auto">
        {/* Header */}
        <header className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center gap-2 bg-gradient-to-r from-[#2874f0] to-purple-600 px-4 py-2 rounded-xl shadow-lg">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
                <span className="text-sm font-black text-white tracking-tight">SLA VISUALIZER</span>
              </div>
              <div className="text-xs text-slate-500">|</div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider">
                <span>{activeTab}</span>
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent mb-2">
              {activeTab === 'Transport' && 'Transit Lane Accuracy'}
              {activeTab === 'Motherhub' && 'Motherhub Processing Accuracy'}
              {activeTab === 'PH' && 'Pickup Hub Performance'}
              {activeTab === 'DH' && 'Delivery Hub Performance'}
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Surfacing buffer gaps in {activeTab} master data by analyzing P95 vs Config SLA.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 bg-slate-800/80 backdrop-blur-xl border border-white/10 p-1 rounded-xl shadow-lg overflow-hidden">
              <div className="flex flex-col px-3 border-r border-white/10">
                <span className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">
                  {currentTabInfo?.fromLabel}
                </span>
                <input
                  type="text"
                  placeholder="All Codes"
                  className="py-1 text-xs font-semibold focus:outline-none w-28 bg-transparent text-white placeholder-slate-500"
                  value={fromFilter}
                  onChange={(e) => setFromFilter(e.target.value)}
                />
              </div>
              <ArrowRightLeft className="w-3 h-3 text-slate-400 mx-1" />
              <div className="flex flex-col px-3">
                <span className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">
                  {currentTabInfo?.toLabel}
                </span>
                <input
                  type="text"
                  placeholder="Filter Step"
                  className="py-1 text-xs font-semibold focus:outline-none w-28 bg-transparent text-white placeholder-slate-500"
                  value={toFilter}
                  onChange={(e) => setToFilter(e.target.value)}
                />
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Global Search..."
                className="pl-10 pr-4 py-3 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2874f0]/50 bg-slate-800/80 backdrop-blur-xl min-w-[200px] shadow-lg text-sm text-white placeholder-slate-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </header>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <StatCard
            title="Priority Actions"
            value={filteredData.length}
            icon={Activity}
            color="bg-gradient-to-br from-red-500 to-red-600"
          />
          <StatCard
            title="Total Savings"
            value={`${filteredData.reduce((acc, curr) => acc + parseFloat(curr.bufferGap!), 0).toFixed(1)}d`}
            icon={TrendingDown}
            color="bg-gradient-to-br from-blue-500 to-blue-600"
          />
          <StatCard
            title="Max Impact Score"
            value={filteredData[0]?.impactScore || 0}
            icon={Zap}
            color="bg-gradient-to-br from-yellow-500 to-orange-500"
          />
          <StatCard
            title="Avg Accuracy"
            value={filteredData.length > 5 ? '64%' : '89%'}
            icon={CheckCircle2}
            color="bg-gradient-to-br from-green-500 to-emerald-600"
          />
        </div>

        {/* File Upload Banner */}
        {uploadMode && (
          <div className="mb-6 p-6 bg-gradient-to-r from-[#2874f0]/20 to-purple-500/20 border border-[#2874f0]/50 rounded-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Upload className="w-5 h-5 text-[#2874f0]" />
                  <h3 className="text-lg font-bold text-white">Upload Data</h3>
                </div>
                <p className="text-sm text-slate-400">Upload CSV file with columns: from_id, to_id, category, shipments, mdm_sla, p95, p99</p>
              </div>
              <label className="cursor-pointer bg-[#2874f0] hover:bg-[#1e5bc6] px-6 py-3 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2">
                <Upload className="w-4 h-4" />
                Choose File
                <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
          </div>
        )}

        {/* Main Table */}
        <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
          <div className="p-6 border-b border-white/10 flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2 text-white">
              <AlertTriangle className="text-orange-500 w-5 h-5" />
              {activeTab} Optimization Rankings
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold bg-[#2874f0] text-white px-4 py-1.5 rounded-full uppercase tracking-tight shadow-lg">
                MAX IMPACT FIRST
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-800/50 border-y border-white/10">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {currentTabInfo?.fromLabel}
                  </th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {currentTabInfo?.toLabel}
                  </th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">
                    Volume
                  </th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">
                    Config SLA
                  </th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">
                    Actual P95
                  </th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">
                    Actual P99
                  </th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">
                    Buffer Gap
                  </th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">
                    Suggested
                  </th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Impact Score
                  </th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredData.length > 0 ? (
                  filteredData.map((item) => (
                    <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-4 font-bold text-white">{item.from_id}</td>
                      <td className="px-6 py-4 font-bold text-slate-300">
                        <span className="text-slate-600 mr-2 text-[8px]">→</span>
                        {item.to_id}
                      </td>
                      <td className="px-6 py-4 text-center text-slate-300 text-sm font-medium">
                        {item.shipments.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-center font-mono text-slate-400 text-sm">{item.mdm_sla}d</td>
                      <td className="px-6 py-4 text-center font-mono font-bold text-emerald-400 text-sm">
                        {item.p95}d
                      </td>
                      <td className="px-6 py-4 text-center font-mono text-slate-400 text-sm">{item.p99}d</td>
                      <td className="px-6 py-4 text-center">
                        <span className="bg-red-500/20 border border-red-500/50 text-red-400 px-3 py-1 rounded-lg font-bold text-xs">
                          -{item.bufferGap}d
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center font-bold text-[#2874f0] text-sm">
                        {(item.p95 + 0.1).toFixed(1)}d
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#2874f0] to-purple-500"
                              style={{ width: `${Math.min(100, item.impactScore!)}%` }}
                            ></div>
                          </div>
                          <span className="text-[10px] font-bold text-slate-400">{item.impactScore}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {item.status === 'Updated' ? (
                          <div className="text-emerald-400 flex items-center justify-end gap-1 text-[10px] font-bold uppercase">
                            <CheckCircle2 className="w-3 h-3" /> Updated
                          </div>
                        ) : (
                          <button
                            onClick={() => setSelectedItem(item)}
                            className="bg-gradient-to-r from-slate-700 to-slate-800 hover:from-[#2874f0] hover:to-[#1e5bc6] text-white px-4 py-2 rounded-lg text-xs font-bold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                          >
                            Review
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={10} className="px-6 py-24 text-center text-slate-500">
                      <Search className="w-12 h-12 mx-auto mb-3 opacity-20" />
                      <p className="font-medium">No results match your current filters in {activeTab}.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Review Modal - Slide from Right */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex justify-end animate-in fade-in duration-300">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          ></div>
          <div className="relative w-full max-w-md bg-gradient-to-b from-slate-900 to-slate-950 h-full shadow-2xl flex flex-col border-l border-white/10 animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-white/10 bg-gradient-to-r from-[#2874f0] to-[#1e5bc6]">
              <h3 className="text-2xl font-bold text-white">Revise Master Data</h3>
              <p className="text-xs text-white/70 mt-1 uppercase tracking-tight font-bold">
                {activeTab} Optimization Task
              </p>
            </div>

            <div className="p-8 flex-grow space-y-8 overflow-y-auto">
              <div className="p-5 bg-slate-800/50 border border-white/10 rounded-2xl space-y-3 backdrop-blur-xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Network Identification
                </p>
                <div className="flex items-center justify-between font-bold text-white">
                  <div className="flex flex-col">
                    <span className="text-[8px] text-slate-500 uppercase">{currentTabInfo?.fromLabel}</span>
                    <span className="text-lg">{selectedItem.from_id}</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-600" />
                  <div className="flex flex-col text-right">
                    <span className="text-[8px] text-slate-500 uppercase">{currentTabInfo?.toLabel}</span>
                    <span className="text-lg">{selectedItem.to_id}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 bg-slate-800/50 border border-white/10 rounded-2xl text-center backdrop-blur-xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-2 tracking-widest">MDM Config</p>
                  <p className="text-3xl font-black text-white">{selectedItem.mdm_sla}d</p>
                </div>
                <div className="p-5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-center backdrop-blur-xl">
                  <p className="text-[10px] font-bold text-emerald-400 uppercase mb-2 tracking-widest">Actual P95</p>
                  <p className="text-3xl font-black text-emerald-300">{selectedItem.p95}d</p>
                </div>
              </div>

              <div className="p-6 bg-blue-500/10 border border-blue-500/30 rounded-2xl backdrop-blur-xl">
                <h4 className="font-bold text-blue-400 text-sm mb-4 flex items-center gap-2 uppercase tracking-tight">
                  <Activity className="w-4 h-4" /> Optimization Analytics
                </h4>
                <div className="space-y-4 text-xs text-slate-300 font-medium">
                  <div className="flex justify-between">
                    <span>Analysis Sample:</span>
                    <span className="font-bold text-white">{selectedItem.shipments.toLocaleString()} Orders</span>
                  </div>
                  <div className="flex justify-between border-t border-blue-500/20 pt-3">
                    <span>Buffer to Remove:</span>
                    <span className="font-bold text-red-400">{selectedItem.bufferGap} Days</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                  Proposed System Update
                </label>
                <div className="text-6xl font-black bg-gradient-to-r from-[#2874f0] to-purple-500 bg-clip-text text-transparent flex items-baseline gap-2">
                  {(selectedItem.p95 + 0.1).toFixed(1)}
                  <span className="text-lg font-bold text-white">Days</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 flex items-center gap-2">
                  <Info className="w-3 h-3" />
                  Includes a standard 2.4-hour safety margin over P95.
                </p>
              </div>
            </div>

            <div className="p-6 border-t border-white/10 bg-slate-900/80 backdrop-blur-xl flex gap-4">
              <button
                className="flex-1 py-3 border border-white/10 rounded-xl font-bold text-slate-300 bg-slate-800/50 hover:bg-slate-700/50 transition-all duration-300"
                onClick={() => setSelectedItem(null)}
              >
                Cancel
              </button>
              <button
                className="flex-[2] py-3 bg-gradient-to-r from-[#2874f0] to-[#1e5bc6] text-white rounded-xl font-bold shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
                onClick={() => handleUpdate(selectedItem)}
                disabled={isUpdating}
              >
                {isUpdating ? (
                  <RefreshCcw className="w-4 h-4 animate-spin" />
                ) : (
                  <RefreshCcw className="w-4 h-4" />
                )}
                {isUpdating ? 'Synchronizing...' : 'Apply MDM Revision'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notification Toast */}
      {notification && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] bg-gradient-to-r from-slate-900 to-slate-800 border border-white/20 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 backdrop-blur-xl animate-in slide-in-from-bottom-8 duration-300">
          <div className="bg-gradient-to-br from-emerald-500 to-green-600 p-1.5 rounded-full">
            <CheckCircle2 className="text-white w-4 h-4" />
          </div>
          <span className="font-bold text-sm tracking-tight">{notification}</span>
        </div>
      )}
    </div>
  );
}

export default App;
