import React, { useState } from 'react';
import { Brain, AlertTriangle, TrendingUp, Cloud, Anchor, Clock } from 'lucide-react';

const DelayPrediction = () => {
  const [selectedPort, setSelectedPort] = useState('all');

  const aiPredictions = [
    {
      vessel: 'MV COAL STAR',
      currentLocation: 'Arabian Sea',
      destination: 'Haldia',
      predictedDelay: 6.5,
      confidence: 87,
      factors: ['Heavy rainfall', 'High traffic', 'Tidal conditions'],
      riskLevel: 'high',
      eta: '2024-12-28 14:30',
      revisedEta: '2024-12-28 21:00',
      demurrageImpact: 15600
    },
    {
      vessel: 'MV IRON DUKE',
      currentLocation: 'Bay of Bengal',
      destination: 'Visakhapatnam',
      predictedDelay: 2.3,
      confidence: 92,
      factors: ['Minor weather delay', 'Port congestion'],
      riskLevel: 'medium',
      eta: '2024-12-30 09:15',
      revisedEta: '2024-12-30 11:28',
      demurrageImpact: 4800
    },
    {
      vessel: 'MV STEEL WIND',
      currentLocation: 'Indian Ocean',
      destination: 'Paradip',
      predictedDelay: 0.5,
      confidence: 78,
      factors: ['Favorable weather', 'Low traffic'],
      riskLevel: 'low',
      eta: '2025-01-02 16:45',
      revisedEta: '2025-01-02 17:15',
      demurrageImpact: 800
    },
  ];

  const portAnalytics = [
    {
      port: 'Haldia',
      avgDelay: 4.2,
      congestionLevel: 78,
      weatherRisk: 'high',
      predictedDelays: 3,
      totalImpact: 28400
    },
    {
      port: 'Visakhapatnam',
      avgDelay: 2.8,
      congestionLevel: 45,
      weatherRisk: 'medium',
      predictedDelays: 2,
      totalImpact: 15600
    },
    {
      port: 'Paradip',
      avgDelay: 1.9,
      congestionLevel: 32,
      weatherRisk: 'low',
      predictedDelays: 1,
      totalImpact: 5200
    },
  ];

  const mlFactors = [
    { name: 'Weather Conditions', impact: 35, trend: 'increasing' },
    { name: 'Port Congestion', impact: 28, trend: 'stable' },
    { name: 'Tidal Patterns', impact: 18, trend: 'decreasing' },
    { name: 'Vessel Traffic', impact: 12, trend: 'stable' },
    { name: 'Seasonal Patterns', impact: 7, trend: 'increasing' },
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'text-red-400 bg-red-500';
      case 'medium': return 'text-yellow-400 bg-yellow-500';
      case 'low': return 'text-green-400 bg-green-500';
      default: return 'text-slate-400 bg-slate-500';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="h-3 w-3 text-red-400" />;
      case 'decreasing': return <TrendingUp className="h-3 w-3 text-green-400 transform rotate-180" />;
      default: return <div className="h-3 w-3 bg-slate-400 rounded-full"></div>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Brain className="h-8 w-8 text-purple-400" />
          <div>
            <h2 className="text-2xl font-bold text-white">AI Delay Prediction</h2>
            <p className="text-slate-400">Machine learning powered delay forecasting</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={selectedPort}
            onChange={(e) => setSelectedPort(e.target.value)}
            className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
          >
            <option value="all">All Ports</option>
            <option value="haldia">Haldia</option>
            <option value="visakhapatnam">Visakhapatnam</option>
            <option value="paradip">Paradip</option>
          </select>
        </div>
      </div>

      {/* AI Model Status */}
      <div className="bg-gradient-to-r from-purple-800 to-blue-800 rounded-lg p-6 border border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">ML Model Status</h3>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-400 text-sm">Model Active</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">94.2%</p>
            <p className="text-slate-300 text-sm">Prediction Accuracy</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">72hrs</p>
            <p className="text-slate-300 text-sm">Forecast Window</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">15min</p>
            <p className="text-slate-300 text-sm">Update Frequency</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">1,247</p>
            <p className="text-slate-300 text-sm">Training Data Points</p>
          </div>
        </div>
      </div>

      {/* Vessel Delay Predictions */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Active Vessel Predictions</h3>
        <div className="grid grid-cols-1 gap-4">
          {aiPredictions.map((prediction, index) => (
            <div key={index} className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-bold text-white text-lg">{prediction.vessel}</h4>
                  <p className="text-slate-400 text-sm">{prediction.currentLocation} → {prediction.destination}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs bg-opacity-20 ${getRiskColor(prediction.riskLevel)}`}>
                    {prediction.riskLevel.toUpperCase()} RISK
                  </span>
                  <div className="text-right">
                    <p className="text-white font-bold">{prediction.confidence}%</p>
                    <p className="text-slate-400 text-xs">Confidence</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-slate-400 text-sm mb-2">Predicted Delay</p>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-orange-400" />
                    <span className="text-2xl font-bold text-orange-400">{prediction.predictedDelay}h</span>
                  </div>
                  <p className="text-slate-400 text-xs mt-1">
                    Demurrage Impact: ${prediction.demurrageImpact.toLocaleString()}
                  </p>
                </div>

                <div>
                  <p className="text-slate-400 text-sm mb-2">ETA Comparison</p>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 text-sm">Original:</span>
                      <span className="text-white">{new Date(prediction.eta).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 text-sm">Revised:</span>
                      <span className="text-orange-400">{new Date(prediction.revisedEta).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-slate-400 text-sm mb-2">Contributing Factors</p>
                  <div className="space-y-1">
                    {prediction.factors.map((factor, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <AlertTriangle className="h-3 w-3 text-yellow-400" />
                        <span className="text-slate-300 text-sm">{factor}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Port Analytics */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Port Performance Analytics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {portAnalytics.map((port, index) => (
            <div key={index} className="bg-slate-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-white">{port.port}</h4>
                <Anchor className="h-5 w-5 text-blue-400" />
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">Avg Delay</span>
                    <span className="text-white">{port.avgDelay}h</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">Congestion</span>
                    <span className="text-white">{port.congestionLevel}%</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${port.congestionLevel}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Weather Risk</span>
                  <span className={getRiskColor(port.weatherRisk).split(' ')[0]}>
                    {port.weatherRisk}
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-600">
                  <p className="text-slate-400 text-xs">Predicted Financial Impact</p>
                  <p className="text-orange-400 font-bold">${port.totalImpact.toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ML Factor Analysis */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Machine Learning Factor Analysis</h3>
        <div className="space-y-4">
          {mlFactors.map((factor, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-white font-medium">{factor.name}</span>
                <div className="flex items-center space-x-1">
                  {getTrendIcon(factor.trend)}
                  <span className="text-xs text-slate-400">{factor.trend}</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-32 bg-slate-600 rounded-full h-2">
                  <div 
                    className="bg-purple-500 h-2 rounded-full"
                    style={{ width: `${factor.impact}%` }}
                  ></div>
                </div>
                <span className="text-white font-bold w-12 text-right">{factor.impact}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DelayPrediction;