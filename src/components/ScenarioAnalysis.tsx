import React, { useState } from 'react';
import { BarChart3, Play, RefreshCw, Download, TrendingUp, TrendingDown } from 'lucide-react';

const ScenarioAnalysis = () => {
  const [activeScenario, setActiveScenario] = useState('base');
  const [isRunning, setIsRunning] = useState(false);

  const scenarios = [
    {
      id: 'base',
      name: 'Current Operations',
      description: 'Baseline scenario with current logistics strategy',
      status: 'completed',
      totalCost: 2850000,
      vessels: 8,
      avgDelay: 4.2,
      demurrage: 220000,
      efficiency: 78
    },
    {
      id: 'optimized',
      name: 'AI Optimized Routes',
      description: 'Routes optimized using AI recommendations',
      status: 'completed',
      totalCost: 2520000,
      vessels: 7,
      avgDelay: 2.8,
      demurrage: 140000,
      efficiency: 89
    },
    {
      id: 'weather',
      name: 'Bad Weather Impact',
      description: 'Scenario simulating monsoon season delays',
      status: 'completed',
      totalCost: 3320000,
      vessels: 8,
      avgDelay: 8.5,
      demurrage: 680000,
      efficiency: 65
    },
    {
      id: 'capacity',
      name: 'Increased Capacity',
      description: 'What-if analysis with 25% more cargo volume',
      status: 'pending',
      totalCost: null,
      vessels: null,
      avgDelay: null,
      demurrage: null,
      efficiency: null
    }
  ];

  const sensitivityAnalysis = [
    {
      parameter: 'Ocean Freight Rate',
      baseValue: '$45/MT',
      variation: '±20%',
      impactLow: -285000,
      impactHigh: 285000,
      sensitivity: 'High'
    },
    {
      parameter: 'Port Handling Cost',
      baseValue: '$12/MT',
      variation: '±15%',
      impactLow: -67500,
      impactHigh: 67500,
      sensitivity: 'Medium'
    },
    {
      parameter: 'Railway Freight',
      baseValue: '$28/MT',
      variation: '±25%',
      impactLow: -245000,
      impactHigh: 245000,
      sensitivity: 'High'
    },
    {
      parameter: 'Vessel Delay (hrs)',
      baseValue: '4.2',
      variation: '±50%',
      impactLow: -110000,
      impactHigh: 340000,
      sensitivity: 'Critical'
    },
    {
      parameter: 'Port Storage Days',
      baseValue: '8',
      variation: '±30%',
      impactLow: -45000,
      impactHigh: 89000,
      sensitivity: 'Low'
    }
  ];

  const comparisonMetrics = [
    { name: 'Total Cost', unit: '$', format: 'currency' },
    { name: 'Ocean Freight', unit: '$', format: 'currency' },
    { name: 'Port Handling', unit: '$', format: 'currency' },
    { name: 'Railway Cost', unit: '$', format: 'currency' },
    { name: 'Demurrage', unit: '$', format: 'currency' },
    { name: 'Vessels Used', unit: '', format: 'number' },
    { name: 'Avg Delay', unit: 'hrs', format: 'decimal' },
    { name: 'Efficiency', unit: '%', format: 'percentage' }
  ];

  const runScenario = (scenarioId: string) => {
    setIsRunning(true);
    setActiveScenario(scenarioId);
    
    // Simulate scenario execution
    setTimeout(() => {
      setIsRunning(false);
      // Update scenario status
      const scenario = scenarios.find(s => s.id === scenarioId);
      if (scenario) {
        scenario.status = 'completed';
        // Add simulated results for capacity scenario
        if (scenarioId === 'capacity') {
          scenario.totalCost = 3580000;
          scenario.vessels = 10;
          scenario.avgDelay = 5.8;
          scenario.demurrage = 385000;
          scenario.efficiency = 82;
        }
      }
    }, 3000);
  };

  const getSensitivityColor = (level: string) => {
    switch (level) {
      case 'Critical': return 'text-red-400 bg-red-500';
      case 'High': return 'text-orange-400 bg-orange-500';
      case 'Medium': return 'text-yellow-400 bg-yellow-500';
      case 'Low': return 'text-green-400 bg-green-500';
      default: return 'text-slate-400 bg-slate-500';
    }
  };

  const formatValue = (value: number | null, format: string) => {
    if (value === null) return 'Pending';
    
    switch (format) {
      case 'currency':
        return `$${value.toLocaleString()}`;
      case 'percentage':
        return `${value}%`;
      case 'decimal':
        return value.toFixed(1);
      default:
        return value.toString();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <BarChart3 className="h-8 w-8 text-blue-400" />
          <div>
            <h2 className="text-2xl font-bold text-white">Scenario Analysis</h2>
            <p className="text-slate-400">What-if analysis and sensitivity testing</p>
          </div>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white flex items-center space-x-2 transition-colors">
          <Download className="h-4 w-4" />
          <span>Export Results</span>
        </button>
      </div>

      {/* Scenario Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
        {scenarios.map((scenario) => (
          <div 
            key={scenario.id}
            className={`bg-slate-800 rounded-lg p-6 border transition-all cursor-pointer ${
              activeScenario === scenario.id 
                ? 'border-blue-500 shadow-lg shadow-blue-500/20' 
                : 'border-slate-700 hover:border-slate-600'
            }`}
            onClick={() => setActiveScenario(scenario.id)}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">{scenario.name}</h3>
              <div className="flex items-center space-x-2">
                {scenario.status === 'completed' && (
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                )}
                {scenario.status === 'pending' && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      runScenario(scenario.id);
                    }}
                    disabled={isRunning}
                    className="p-1 bg-blue-600 hover:bg-blue-700 rounded disabled:opacity-50"
                  >
                    {isRunning && activeScenario === scenario.id ? (
                      <RefreshCw className="h-3 w-3 text-white animate-spin" />
                    ) : (
                      <Play className="h-3 w-3 text-white" />
                    )}
                  </button>
                )}
              </div>
            </div>

            <p className="text-slate-400 text-sm mb-4">{scenario.description}</p>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-400 text-sm">Total Cost</span>
                <span className="text-white font-medium">
                  {formatValue(scenario.totalCost, 'currency')}
                </span>
              </div>
              
              {scenario.status === 'completed' && (
                <>
                  <div className="flex justify-between">
                    <span className="text-slate-400 text-sm">Vessels</span>
                    <span className="text-white font-medium">{scenario.vessels}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 text-sm">Avg Delay</span>
                    <span className="text-white font-medium">{scenario.avgDelay}h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 text-sm">Efficiency</span>
                    <span className="text-white font-medium">{scenario.efficiency}%</span>
                  </div>
                </>
              )}

              {isRunning && activeScenario === scenario.id && (
                <div className="text-center py-4">
                  <div className="animate-spin w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full mx-auto mb-2"></div>
                  <p className="text-blue-400 text-sm">Running analysis...</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Scenario Comparison */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Scenario Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 text-slate-400 font-medium">Metric</th>
                {scenarios.filter(s => s.status === 'completed').map(scenario => (
                  <th key={scenario.id} className="text-right py-3 text-slate-400 font-medium">
                    {scenario.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-700">
                <td className="py-3 text-white">Total Cost</td>
                <td className="py-3 text-right text-white">$2,850,000</td>
                <td className="py-3 text-right text-green-400">$2,520,000</td>
                <td className="py-3 text-right text-red-400">$3,320,000</td>
              </tr>
              <tr className="border-b border-slate-700">
                <td className="py-3 text-white">Cost Difference</td>
                <td className="py-3 text-right text-slate-400">Baseline</td>
                <td className="py-3 text-right text-green-400 flex items-center justify-end space-x-1">
                  <TrendingDown className="h-4 w-4" />
                  <span>-$330,000</span>
                </td>
                <td className="py-3 text-right text-red-400 flex items-center justify-end space-x-1">
                  <TrendingUp className="h-4 w-4" />
                  <span>+$470,000</span>
                </td>
              </tr>
              <tr className="border-b border-slate-700">
                <td className="py-3 text-white">Vessels Used</td>
                <td className="py-3 text-right text-white">8</td>
                <td className="py-3 text-right text-green-400">7</td>
                <td className="py-3 text-right text-white">8</td>
              </tr>
              <tr className="border-b border-slate-700">
                <td className="py-3 text-white">Average Delay</td>
                <td className="py-3 text-right text-white">4.2h</td>
                <td className="py-3 text-right text-green-400">2.8h</td>
                <td className="py-3 text-right text-red-400">8.5h</td>
              </tr>
              <tr>
                <td className="py-3 text-white">Efficiency</td>
                <td className="py-3 text-right text-white">78%</td>
                <td className="py-3 text-right text-green-400">89%</td>
                <td className="py-3 text-right text-red-400">65%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Sensitivity Analysis */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Sensitivity Analysis</h3>
        <div className="space-y-4">
          {sensitivityAnalysis.map((item, index) => (
            <div key={index} className="bg-slate-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-white font-medium">{item.parameter}</p>
                  <p className="text-slate-400 text-sm">Base: {item.baseValue} | Variation: {item.variation}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs bg-opacity-20 ${getSensitivityColor(item.sensitivity)}`}>
                  {item.sensitivity}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-400 text-sm">Downside Impact</p>
                  <p className="text-green-400 font-bold">{formatValue(item.impactLow, 'currency')}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Upside Impact</p>
                  <p className="text-red-400 font-bold">+{formatValue(Math.abs(item.impactHigh), 'currency')}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScenarioAnalysis;