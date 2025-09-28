import React, { useState } from 'react';
import { Calculator, TrendingDown, MapPin, Factory, Truck, Ship } from 'lucide-react';

const OptimizationEngine = () => {
  const [optimizationStatus, setOptimizationStatus] = useState('idle');
  const [selectedScenario, setSelectedScenario] = useState('current');

  const runOptimization = () => {
    setOptimizationStatus('running');
    setTimeout(() => setOptimizationStatus('completed'), 3000);
  };

  const optimizationResults = [
    {
      scenario: 'Current Plan',
      totalCost: 2850000,
      oceanFreight: 1200000,
      portHandling: 450000,
      railwayFreight: 980000,
      demurrage: 220000,
      vessels: 8,
      avgDelay: 4.2,
    },
    {
      scenario: 'AI Optimized',
      totalCost: 2520000,
      oceanFreight: 1150000,
      portHandling: 380000,
      railwayFreight: 850000,
      demurrage: 140000,
      vessels: 7,
      avgDelay: 2.8,
      savings: 330000,
      improvement: 11.6,
    },
  ];

  const routeOptimization = [
    {
      cargo: 'Coking Coal',
      quantity: '75,000 MT',
      origin: 'Newcastle',
      currentRoute: 'Newcastle → Haldia → Rourkela',
      optimizedRoute: 'Newcastle → Paradip → Rourkela',
      currentCost: 285000,
      optimizedCost: 248000,
      savings: 37000,
      reason: 'Lower port handling charges at Paradip'
    },
    {
      cargo: 'Iron Ore',
      quantity: '82,000 MT',
      origin: 'Richards Bay',
      currentRoute: 'Richards Bay → Visakhapatnam → Bhilai',
      optimizedRoute: 'Richards Bay → Paradip → Bhilai',
      currentCost: 325000,
      optimizedCost: 289000,
      savings: 36000,
      reason: 'Better railway connectivity and lower demurrage'
    },
    {
      cargo: 'Limestone',
      quantity: '45,000 MT',
      origin: 'Dampier',
      currentRoute: 'Dampier → Haldia → Bokaro',
      optimizedRoute: 'Dampier → Visakhapatnam → Bokaro',
      currentCost: 195000,
      optimizedCost: 167000,
      savings: 28000,
      reason: 'Sequential discharge optimization'
    },
  ];

  const constraints = [
    { name: 'Port Storage Capacity', status: 'satisfied', utilization: 78 },
    { name: 'Plant Inventory Limits', status: 'satisfied', utilization: 85 },
    { name: 'Railway Rake Availability', status: 'critical', utilization: 95 },
    { name: 'Vessel Call Limitations', status: 'satisfied', utilization: 70 },
    { name: 'Quality Requirements', status: 'satisfied', utilization: 100 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'satisfied': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'critical': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Optimization Engine</h2>
        <button
          onClick={runOptimization}
          disabled={optimizationStatus === 'running'}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 px-6 py-2 rounded-lg text-white transition-colors flex items-center space-x-2"
        >
          <Calculator className="h-4 w-4" />
          <span>{optimizationStatus === 'running' ? 'Optimizing...' : 'Run Optimization'}</span>
        </button>
      </div>

      {/* Optimization Status */}
      {optimizationStatus === 'running' && (
        <div className="bg-blue-800 bg-opacity-20 border border-blue-600 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="animate-spin w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full"></div>
            <div>
              <p className="text-blue-400 font-medium">AI Optimization in Progress</p>
              <p className="text-blue-300 text-sm">Analyzing vessel schedules, port capacities, and cost constraints...</p>
            </div>
          </div>
        </div>
      )}

      {/* Results Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {optimizationResults.map((result, index) => (
          <div key={index} className={`bg-slate-800 rounded-lg p-6 border ${
            result.scenario === 'AI Optimized' ? 'border-green-500' : 'border-slate-700'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">{result.scenario}</h3>
              {result.savings && (
                <div className="flex items-center space-x-1 text-green-400">
                  <TrendingDown className="h-4 w-4" />
                  <span className="font-bold">${result.savings.toLocaleString()} saved</span>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-white">${result.totalCost.toLocaleString()}</p>
                <p className="text-slate-400">Total Logistics Cost</p>
                {result.improvement && (
                  <p className="text-green-400 text-sm mt-1">{result.improvement}% improvement</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-400">Ocean Freight</p>
                  <p className="text-white font-medium">${result.oceanFreight.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-slate-400">Port Handling</p>
                  <p className="text-white font-medium">${result.portHandling.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-slate-400">Railway Freight</p>
                  <p className="text-white font-medium">${result.railwayFreight.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-slate-400">Demurrage</p>
                  <p className="text-white font-medium">${result.demurrage.toLocaleString()}</p>
                </div>
              </div>

              <div className="flex justify-between text-sm">
                <div className="text-center">
                  <p className="text-white font-bold">{result.vessels}</p>
                  <p className="text-slate-400">Vessels</p>
                </div>
                <div className="text-center">
                  <p className="text-white font-bold">{result.avgDelay}h</p>
                  <p className="text-slate-400">Avg Delay</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Route Optimization Details */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Route Optimization Recommendations</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 text-slate-400 font-medium">Cargo</th>
                <th className="text-left py-3 text-slate-400 font-medium">Current Route</th>
                <th className="text-left py-3 text-slate-400 font-medium">Optimized Route</th>
                <th className="text-right py-3 text-slate-400 font-medium">Savings</th>
                <th className="text-left py-3 text-slate-400 font-medium">Reason</th>
              </tr>
            </thead>
            <tbody>
              {routeOptimization.map((route, index) => (
                <tr key={index} className="border-b border-slate-700 hover:bg-slate-700">
                  <td className="py-4">
                    <div>
                      <p className="text-white font-medium">{route.cargo}</p>
                      <p className="text-slate-400 text-sm">{route.quantity}</p>
                    </div>
                  </td>
                  <td className="py-4">
                    <p className="text-slate-400 text-sm">{route.currentRoute}</p>
                    <p className="text-red-400 text-sm">${route.currentCost.toLocaleString()}</p>
                  </td>
                  <td className="py-4">
                    <p className="text-white text-sm">{route.optimizedRoute}</p>
                    <p className="text-green-400 text-sm">${route.optimizedCost.toLocaleString()}</p>
                  </td>
                  <td className="py-4 text-right">
                    <p className="text-green-400 font-bold">${route.savings.toLocaleString()}</p>
                    <p className="text-green-300 text-sm">
                      -{((route.savings / route.currentCost) * 100).toFixed(1)}%
                    </p>
                  </td>
                  <td className="py-4">
                    <p className="text-slate-300 text-sm">{route.reason}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Constraints Status */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Operational Constraints</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {constraints.map((constraint, index) => (
            <div key={index} className="bg-slate-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-white font-medium">{constraint.name}</p>
                <span className={`text-sm ${getStatusColor(constraint.status)}`}>
                  {constraint.status}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-slate-600 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      constraint.status === 'satisfied' ? 'bg-green-500' :
                      constraint.status === 'warning' ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                    style={{ width: `${constraint.utilization}%` }}
                  ></div>
                </div>
                <span className="text-slate-400 text-sm">{constraint.utilization}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OptimizationEngine;