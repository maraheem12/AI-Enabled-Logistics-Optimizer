import React, { useState, useEffect } from 'react';
import { Ship, Factory, TrendingUp, AlertTriangle, BarChart3, Settings } from 'lucide-react';
import Dashboard from './components/Dashboard';
import VesselTracking from './components/VesselTracking';
import OptimizationEngine from './components/OptimizationEngine';
import DelayPrediction from './components/DelayPrediction';
import ScenarioAnalysis from './components/ScenarioAnalysis';
import DataIntegration from './components/DataIntegration';

const navigation = [
  { name: 'Dashboard', icon: BarChart3, component: 'dashboard' },
  { name: 'Vessel Tracking', icon: Ship, component: 'vessels' },
  { name: 'Optimization Engine', icon: TrendingUp, component: 'optimization' },
  { name: 'Delay Prediction', icon: AlertTriangle, component: 'prediction' },
  { name: 'Scenario Analysis', icon: Settings, component: 'scenarios' },
  { name: 'Data Integration', icon: Factory, component: 'integration' },
];

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial data loading
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'vessels':
        return <VesselTracking />;
      case 'optimization':
        return <OptimizationEngine />;
      case 'prediction':
        return <DelayPrediction />;
      case 'scenarios':
        return <ScenarioAnalysis />;
      case 'integration':
        return <DataIntegration />;
      default:
        return <Dashboard />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-white mb-2">SAIL Logistics Optimizer</h2>
          <p className="text-slate-400">Initializing AI-powered logistics system...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <Factory className="h-8 w-8 text-blue-500" />
              <div>
                <h1 className="text-xl font-bold text-white">SAIL Logistics Optimizer</h1>
                <p className="text-sm text-slate-400">AI-Enabled Steel Supply Chain Management</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-medium text-white">Steel Authority of India Limited</p>
              <p className="text-xs text-slate-400">Eastern Region Operations</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <nav className="bg-slate-800 w-64 min-h-screen border-r border-slate-700">
          <div className="p-4">
            <div className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.component}
                    onClick={() => setActiveTab(item.component)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all ${
                      activeTab === item.component
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderActiveComponent()}
        </main>
      </div>
    </div>
  );
}

export default App;