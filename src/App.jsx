import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Map, 
  BarChart3, 
  FileText, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  MessageSquare,
  Search,
  Bell,
  User,
  ChevronRight,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const App = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  // Chart Data
  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Total Crimes',
        data: [1200, 1100, 1350, 1050, 980, 850],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#3b82f6',
        pointBorderColor: '#fff',
        pointHoverRadius: 6,
      },
      {
        label: 'Solved Cases',
        data: [800, 750, 900, 850, 820, 780],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#10b981',
        pointBorderColor: '#fff',
        pointHoverRadius: 6,
      }
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#94a3b8',
          usePointStyle: true,
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#fff',
        bodyColor: '#cbd5e1',
        padding: 12,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#94a3b8',
        },
      },
      y: {
        grid: {
          color: 'rgba(148, 163, 184, 0.1)',
        },
        ticks: {
          color: '#94a3b8',
        },
      },
    },
  };

  const navItems = [
    { name: 'Overview', icon: <LayoutDashboard size={20} /> },
    { name: 'Crime Map', icon: <Map size={20} /> },
    { name: 'District Rankings', icon: <BarChart3 size={20} /> },
    { name: 'Reports', icon: <FileText size={20} /> },
  ];

  const stats = [
    { 
      label: 'Total FIRs', 
      value: '12,450', 
      change: '+12%', 
      isPositive: false, 
      icon: <ShieldAlert className="text-blue-500" />,
      bg: 'bg-blue-500/10'
    },
    { 
      label: 'Solved Cases', 
      value: '9,820', 
      change: '+8%', 
      isPositive: true, 
      icon: <CheckCircle2 className="text-emerald-500" />,
      bg: 'bg-emerald-500/10'
    },
    { 
      label: 'Avg Response Time', 
      value: '14.5 min', 
      change: '-2.4 min', 
      isPositive: true, 
      icon: <Clock className="text-amber-500" />,
      bg: 'bg-amber-500/10'
    },
    { 
      label: 'Pending Grievances', 
      value: '1,240', 
      change: '-5%', 
      isPositive: true, 
      icon: <MessageSquare className="text-indigo-500" />,
      bg: 'bg-indigo-500/10'
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#020617] text-slate-200 font-sans w-full">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0f172a] border-r border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
            <ShieldAlert size={24} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight tracking-tight">POLICE ANALYTICS</h1>
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">IG/DIG Dashboard</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.name 
                  ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
              {activeTab === item.name && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shadow-glow" />}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800/50">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold">DIG</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate text-slate-200">DIG Rajesh Kumar</p>
                <p className="text-xs text-slate-500 truncate">Central Range</p>
              </div>
            </div>
            <button className="w-full py-2 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium transition-colors">
              Account Settings
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="h-20 bg-[#0f172a]/50 backdrop-blur-md sticky top-0 z-10 border-b border-slate-800/50 px-8 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">{activeTab}</h2>
            <p className="text-xs text-slate-500">Real-time performance metrics across all zones</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
              <input 
                type="text" 
                placeholder="Search districts, FIRs..." 
                className="bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all w-64"
              />
            </div>
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#020617]"></span>
            </button>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-[#0f172a] rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-all duration-300 group shadow-lg shadow-black/20">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center transition-transform group-hover:scale-110 duration-300`}>
                    {stat.icon}
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${stat.isPositive ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                    {stat.isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {stat.change}
                  </div>
                </div>
                <h3 className="text-slate-400 text-sm font-medium">{stat.label}</h3>
                <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Analytics Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Chart */}
            <div className="lg:col-span-2 bg-[#0f172a] rounded-2xl p-6 border border-slate-800 shadow-lg shadow-black/20">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-lg font-bold text-white">Crime Analytics Trend</h3>
                  <p className="text-sm text-slate-500">Overview of crimes reported vs solved (6 months)</p>
                </div>
                <select className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500">
                  <option>Last 6 Months</option>
                  <option>Last Year</option>
                </select>
              </div>
              <div className="h-80 w-full">
                <Line data={chartData} options={chartOptions} />
              </div>
            </div>

            {/* Ranking List */}
            <div className="bg-[#0f172a] rounded-2xl p-6 border border-slate-800 shadow-lg shadow-black/20">
              <h3 className="text-lg font-bold text-white mb-6">Top Performing Districts</h3>
              <div className="space-y-4">
                {[
                  { name: 'District A', score: 94, trend: '+2.4%' },
                  { name: 'District B', score: 88, trend: '+1.8%' },
                  { name: 'District C', score: 85, trend: '-0.5%' },
                  { name: 'District D', score: 82, trend: '+0.2%' },
                  { name: 'District E', score: 79, trend: '+1.1%' },
                ].map((district, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-800/50 transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center font-bold text-blue-500 border border-slate-800">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-200">{district.name}</p>
                      <div className="w-full bg-slate-900 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div 
                          className="bg-blue-600 h-full rounded-full" 
                          style={{ width: `${district.score}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">{district.score}%</p>
                      <p className={`text-[10px] font-bold ${district.trend.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {district.trend}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-3 border border-slate-800 rounded-xl text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center gap-2">
                View All Districts <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        .shadow-glow {
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
        }
      `}</style>
    </div>
  );
};

export default App;
