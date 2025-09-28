import React, { useState } from 'react';
import { Ship, MapPin, Clock, AlertCircle, CheckCircle } from 'lucide-react';

const VesselTracking = () => {
  const [selectedVessel, setSelectedVessel] = useState<string | null>(null);

  const vessels = [
    {
      id: 'MV001',
      name: 'MV COAL STAR',
      type: 'Bulk Carrier',
      cargo: 'Coking Coal',
      quantity: '75,000 MT',
      origin: 'Newcastle, Australia',
      destination: 'Haldia, India',
      eta: '2024-12-28 14:30',
      status: 'En Route',
      position: { lat: '15.2993°N', lng: '74.1240°E' },
      speed: '14.2 knots',
      delay: 0,
      demurrage: '$0',
      progress: 75
    },
    {
      id: 'MV002',
      name: 'MV IRON DUKE',
      type: 'Ore Carrier',
      cargo: 'Iron Ore',
      quantity: '82,000 MT',
      origin: 'Richards Bay, South Africa',
      destination: 'Visakhapatnam, India',
      eta: '2024-12-30 09:15',
      status: 'Delayed',
      position: { lat: '13.0827°N', lng: '80.2707°E' },
      speed: '12.8 knots',
      delay: 8,
      demurrage: '$12,400',
      progress: 60
    },
    {
      id: 'MV003',
      name: 'MV STEEL WIND',
      type: 'Bulk Carrier',
      cargo: 'Limestone',
      quantity: '45,000 MT',
      origin: 'Dampier, Australia',
      destination: 'Paradip, India',
      eta: '2025-01-02 16:45',
      status: 'Loading',
      position: { lat: '20.5937°S', lng: '116.7133°E' },
      speed: '0 knots',
      delay: 0,
      demurrage: '$0',
      progress: 15
    },
    {
      id: 'MV004',
      name: 'MV OCEAN PEARL',
      type: 'Bulk Carrier',
      cargo: 'Coking Coal',
      quantity: '68,000 MT',
      origin: 'Queensland, Australia',
      destination: 'Paradip, India',
      eta: '2024-12-29 11:20',
      status: 'Discharged',
      position: { lat: '20.2961°N', lng: '85.8245°E' },
      speed: '0 knots',
      delay: 0,
      demurrage: '$0',
      progress: 100
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'En Route': return 'bg-blue-500';
      case 'Loading': return 'bg-yellow-500';
      case 'Delayed': return 'bg-red-500';
      case 'Discharged': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'En Route': return <Ship className="h-4 w-4" />;
      case 'Loading': return <Clock className="h-4 w-4" />;
      case 'Delayed': return <AlertCircle className="h-4 w-4" />;
      case 'Discharged': return <CheckCircle className="h-4 w-4" />;
      default: return <Ship className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Vessel Tracking</h2>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-slate-400">
            Active Vessels: {vessels.filter(v => v.status !== 'Discharged').length}
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white transition-colors">
            Track New Vessel
          </button>
        </div>
      </div>

      {/* Vessel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {vessels.map((vessel) => (
          <div 
            key={vessel.id} 
            className={`bg-slate-800 rounded-lg border transition-all cursor-pointer ${
              selectedVessel === vessel.id 
                ? 'border-blue-500 shadow-lg shadow-blue-500/20' 
                : 'border-slate-700 hover:border-slate-600'
            }`}
            onClick={() => setSelectedVessel(selectedVessel === vessel.id ? null : vessel.id)}
          >
            <div className="p-6">
              {/* Vessel Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-white text-lg">{vessel.name}</h3>
                  <p className="text-slate-400 text-sm">{vessel.type}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-white text-xs flex items-center space-x-1 ${getStatusColor(vessel.status)}`}>
                  {getStatusIcon(vessel.status)}
                  <span>{vessel.status}</span>
                </div>
              </div>

              {/* Cargo Info */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-slate-400 text-sm">Cargo</p>
                  <p className="text-white font-medium">{vessel.cargo}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Quantity</p>
                  <p className="text-white font-medium">{vessel.quantity}</p>
                </div>
              </div>

              {/* Route */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Route Progress</span>
                  <span className="text-white">{vessel.progress}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2 mt-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${vessel.progress}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between mt-2 text-xs text-slate-400">
                  <span>{vessel.origin}</span>
                  <span>{vessel.destination}</span>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-400">ETA</p>
                  <p className="text-white">{new Date(vessel.eta).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-slate-400">Speed</p>
                  <p className="text-white">{vessel.speed}</p>
                </div>
              </div>

              {vessel.delay > 0 && (
                <div className="mt-4 p-3 bg-red-500 bg-opacity-20 rounded-lg">
                  <p className="text-red-400 text-sm">
                    Delayed by {vessel.delay} hours • Demurrage: {vessel.demurrage}
                  </p>
                </div>
              )}

              {/* Expanded Details */}
              {selectedVessel === vessel.id && (
                <div className="mt-4 pt-4 border-t border-slate-700 space-y-3">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-slate-400" />
                    <div>
                      <p className="text-slate-400 text-sm">Current Position</p>
                      <p className="text-white text-sm">{vessel.position.lat}, {vessel.position.lng}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-400">Vessel ID</p>
                      <p className="text-white">{vessel.id}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">AI Delay Risk</p>
                      <p className={vessel.delay > 0 ? 'text-red-400' : 'text-green-400'}>
                        {vessel.delay > 0 ? 'High' : 'Low'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Fleet Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-400">{vessels.filter(v => v.status === 'En Route').length}</p>
            <p className="text-slate-400 text-sm">En Route</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-400">{vessels.filter(v => v.status === 'Loading').length}</p>
            <p className="text-slate-400 text-sm">Loading</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-red-400">{vessels.filter(v => v.status === 'Delayed').length}</p>
            <p className="text-slate-400 text-sm">Delayed</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-400">
              ${vessels.reduce((sum, v) => sum + parseInt(v.demurrage.replace(/[$,]/g, '')) || 0, 0).toLocaleString()}
            </p>
            <p className="text-slate-400 text-sm">Total Demurrage</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VesselTracking;