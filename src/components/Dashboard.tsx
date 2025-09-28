import React from 'react';
import { TrendingUp, TrendingDown, Ship, Factory, Clock, DollarSign } from 'lucide-react';

const Dashboard = () => {
  const kpiData = [
    { 
      title: 'Active Vessels', 
      value: '23', 
      change: '+3', 
      trend: 'up', 
      icon: Ship,
      color: 'blue' 
    },
    { 
      title: 'Port Efficiency', 
      value: '92%', 
      change: '+5%', 
      trend: 'up', 
      icon: TrendingUp,
      color: 'green' 
    },
    { 
      title: 'Avg Demurrage', 
      value: '$12.5K', 
      change: '-8%', 
      trend: 'down', 
      icon: DollarSign,
      color: 'orange' 
    },
    { 
      title: 'Delay Prediction', 
      value: '4.2hrs', 
      change: '-1.3hrs', 
      trend: 'down', 
      icon: Clock,
      color: 'purple' 
    },
  ];

  const recentOptimizations = [
    { vessel: 'MV COAL STAR', route: 'Newcastle → Haldia', savings: '$45,200', status: 'completed' },
    { vessel: 'MV IRON DUKE', route: 'Richards Bay → Visakhapatnam', savings: '$32,800', status: 'in-progress' },
    { vessel: 'MV STEEL WIND', route: 'Dampier → Paradip', savings: '$28,500', status: 'pending' },
  ];

  const plantStatus = [
    { name: 'Bhilai Steel Plant', stock: 85, capacity: 100, status: 'optimal' },
    { name: 'Bokaro Steel Plant', stock: 72, capacity: 100, status: 'good' },
    { name: 'Rourkela Steel Plant', stock: 45, capacity: 100, status: 'low' },
    { name: 'Durgapur Steel Plant', stock: 68, capacity: 100, status: 'good' },
    { name: 'IISCO Steel Plant', stock: 58, capacity: 100, status: 'moderate' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return 'bg-green-500';
      case 'good': return 'bg-blue-500';
      case 'moderate': return 'bg-yellow-500';
      case 'low': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Logistics Dashboard</h2>
        <div className="text-sm text-slate-400">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div key={index} className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${kpi.color}-500 bg-opacity-20`}>
                  <Icon className={`h-6 w-6 text-${kpi.color}-400`} />
                </div>
                <div className={`flex items-center text-sm ${
                  kpi.trend === 'up' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {kpi.trend === 'up' ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
                  {kpi.change}
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{kpi.value}</p>
                <p className="text-slate-400 text-sm">{kpi.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Optimizations */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Cost Optimizations</h3>
          <div className="space-y-4">
            {recentOptimizations.map((opt, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                <div>
                  <p className="font-medium text-white">{opt.vessel}</p>
                  <p className="text-sm text-slate-400">{opt.route}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-400">{opt.savings}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    opt.status === 'completed' ? 'bg-green-500 bg-opacity-20 text-green-400' :
                    opt.status === 'in-progress' ? 'bg-blue-500 bg-opacity-20 text-blue-400' :
                    'bg-yellow-500 bg-opacity-20 text-yellow-400'
                  }`}>
                    {opt.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Plant Status Overview */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Steel Plant Inventory Status</h3>
          <div className="space-y-4">
            {plantStatus.map((plant, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-white font-medium">{plant.name}</p>
                  <p className="text-slate-400 text-sm">{plant.stock}% capacity</p>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getStatusColor(plant.status)}`}
                    style={{ width: `${plant.stock}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights Panel */}
      <div className="bg-gradient-to-r from-blue-800 to-purple-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">AI-Powered Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-black bg-opacity-20 rounded-lg p-4">
            <h4 className="font-medium text-white mb-2">Delay Prediction</h4>
            <p className="text-sm text-slate-200">MV COAL STAR likely to face 6hrs delay at Haldia due to weather conditions</p>
          </div>
          <div className="bg-black bg-opacity-20 rounded-lg p-4">
            <h4 className="font-medium text-white mb-2">Cost Optimization</h4>
            <p className="text-sm text-slate-200">Switching to Paradip for next shipment could save $23,400 in total logistics cost</p>
          </div>
          <div className="bg-black bg-opacity-20 rounded-lg p-4">
            <h4 className="font-medium text-white mb-2">Inventory Alert</h4>
            <p className="text-sm text-slate-200">Rourkela Steel Plant requires priority restocking within 5 days</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;