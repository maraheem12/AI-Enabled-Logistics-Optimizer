import React, { useState } from 'react';
import { Database, Upload, RefreshCw, CheckCircle, AlertCircle, FileSpreadsheet } from 'lucide-react';

const DataIntegration = () => {
  const [uploadStatus, setUploadStatus] = useState<{[key: string]: 'idle' | 'uploading' | 'success' | 'error'}>({});

  const dataSources = [
    {
      id: 'sap',
      name: 'SAP ERP System',
      type: 'Database Connection',
      status: 'connected',
      lastSync: '2024-12-24 08:30:00',
      records: 2847,
      description: 'Material procurement, inventory, and plant operations data'
    },
    {
      id: 'vessel_tracking',
      name: 'Vessel Tracking API',
      type: 'External API',
      status: 'connected',
      lastSync: '2024-12-24 09:45:00',
      records: 23,
      description: 'Real-time vessel positions, ETA updates, and cargo information'
    },
    {
      id: 'weather',
      name: 'Weather Services API',
      type: 'External API',
      status: 'connected',
      lastSync: '2024-12-24 09:50:00',
      records: 156,
      description: 'Weather forecasts, marine conditions, and port weather data'
    },
    {
      id: 'port_data',
      name: 'Port Authority Systems',
      type: 'Manual Upload',
      status: 'pending',
      lastSync: '2024-12-23 15:20:00',
      records: 89,
      description: 'Port congestion data, berth availability, and handling charges'
    }
  ];

  const excelFiles = [
    {
      name: 'STEM_Data_Q4_2024.xlsx',
      type: 'STEM Planning',
      size: '2.4 MB',
      lastModified: '2024-12-20',
      status: 'imported',
      records: 342
    },
    {
      name: 'Vessel_Schedule_Jan2025.xlsx',
      type: 'Vessel Scheduling',
      size: '1.8 MB',
      lastModified: '2024-12-22',
      status: 'imported',
      records: 67
    },
    {
      name: 'Railway_Rates_2024.xlsx',
      type: 'Railway Freight',
      size: '956 KB',
      lastModified: '2024-12-18',
      status: 'pending',
      records: 0
    },
    {
      name: 'Port_Charges_Updated.xlsx',
      type: 'Port Handling',
      size: '1.2 MB',
      lastModified: '2024-12-24',
      status: 'pending',
      records: 0
    }
  ];

  const dataQuality = [
    { metric: 'Data Completeness', value: 94, threshold: 90, status: 'good' },
    { metric: 'Data Accuracy', value: 97, threshold: 95, status: 'excellent' },
    { metric: 'Timeliness', value: 88, threshold: 85, status: 'good' },
    { metric: 'Consistency', value: 92, threshold: 90, status: 'good' },
    { metric: 'Validity', value: 85, threshold: 90, status: 'warning' }
  ];

  const syncSchedule = [
    { source: 'SAP ERP', frequency: 'Every 6 hours', nextSync: '14:30', status: 'scheduled' },
    { source: 'Vessel Tracking', frequency: 'Every 15 minutes', nextSync: '10:05', status: 'active' },
    { source: 'Weather API', frequency: 'Every 30 minutes', nextSync: '10:20', status: 'active' },
    { source: 'Port Systems', frequency: 'Daily at 18:00', nextSync: '18:00', status: 'scheduled' }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected':
      case 'imported':
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-400" />;
      case 'pending':
      case 'uploading':
        return <RefreshCw className="h-4 w-4 text-yellow-400 animate-spin" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-400" />;
      default:
        return <Database className="h-4 w-4 text-slate-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'text-green-400 bg-green-500';
      case 'good': return 'text-blue-400 bg-blue-500';
      case 'warning': return 'text-yellow-400 bg-yellow-500';
      case 'error': return 'text-red-400 bg-red-500';
      default: return 'text-slate-400 bg-slate-500';
    }
  };

  const handleFileUpload = (fileName: string) => {
    setUploadStatus(prev => ({...prev, [fileName]: 'uploading'}));
    
    setTimeout(() => {
      setUploadStatus(prev => ({...prev, [fileName]: 'success'}));
      // Update file status in the array
      const file = excelFiles.find(f => f.name === fileName);
      if (file) {
        file.status = 'imported';
        file.records = Math.floor(Math.random() * 500) + 50;
      }
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Database className="h-8 w-8 text-green-400" />
          <div>
            <h2 className="text-2xl font-bold text-white">Data Integration</h2>
            <p className="text-slate-400">SAP and Excel data source management</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white flex items-center space-x-2 transition-colors">
            <RefreshCw className="h-4 w-4" />
            <span>Sync All</span>
          </button>
          <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-white flex items-center space-x-2 transition-colors">
            <Upload className="h-4 w-4" />
            <span>Upload File</span>
          </button>
        </div>
      </div>

      {/* Data Sources Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {dataSources.map((source) => (
          <div key={source.id} className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                {getStatusIcon(source.status)}
                <div>
                  <h3 className="font-semibold text-white">{source.name}</h3>
                  <p className="text-slate-400 text-sm">{source.type}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs ${
                source.status === 'connected' ? 'bg-green-500 bg-opacity-20 text-green-400' :
                'bg-yellow-500 bg-opacity-20 text-yellow-400'
              }`}>
                {source.status}
              </span>
            </div>

            <p className="text-slate-300 text-sm mb-4">{source.description}</p>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-400">Last Sync</p>
                <p className="text-white">{new Date(source.lastSync).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-slate-400">Records</p>
                <p className="text-white font-bold">{source.records.toLocaleString()}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Excel File Management */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
          <FileSpreadsheet className="h-5 w-5" />
          <span>Excel File Management</span>
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 text-slate-400 font-medium">File Name</th>
                <th className="text-left py-3 text-slate-400 font-medium">Type</th>
                <th className="text-left py-3 text-slate-400 font-medium">Size</th>
                <th className="text-left py-3 text-slate-400 font-medium">Modified</th>
                <th className="text-left py-3 text-slate-400 font-medium">Records</th>
                <th className="text-left py-3 text-slate-400 font-medium">Status</th>
                <th className="text-left py-3 text-slate-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {excelFiles.map((file, index) => (
                <tr key={index} className="border-b border-slate-700 hover:bg-slate-700">
                  <td className="py-4">
                    <div className="flex items-center space-x-2">
                      <FileSpreadsheet className="h-4 w-4 text-green-400" />
                      <span className="text-white font-medium">{file.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-slate-300">{file.type}</td>
                  <td className="py-4 text-slate-300">{file.size}</td>
                  <td className="py-4 text-slate-300">{file.lastModified}</td>
                  <td className="py-4 text-white font-bold">{file.records.toLocaleString()}</td>
                  <td className="py-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(uploadStatus[file.name] || file.status)}
                      <span className={`text-sm ${
                        (uploadStatus[file.name] || file.status) === 'imported' ? 'text-green-400' :
                        (uploadStatus[file.name] || file.status) === 'uploading' ? 'text-yellow-400' :
                        'text-slate-400'
                      }`}>
                        {uploadStatus[file.name] || file.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-4">
                    {file.status === 'pending' && (
                      <button
                        onClick={() => handleFileUpload(file.name)}
                        disabled={uploadStatus[file.name] === 'uploading'}
                        className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 px-3 py-1 rounded text-sm text-white transition-colors"
                      >
                        Import
                      </button>
                    )}
                    {file.status === 'imported' && (
                      <span className="text-green-400 text-sm">✓ Imported</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Data Quality Metrics */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Data Quality Metrics</h3>
          <div className="space-y-4">
            {dataQuality.map((metric, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">{metric.metric}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-white">{metric.value}%</span>
                    <span className={`px-2 py-1 rounded-full text-xs bg-opacity-20 ${getStatusColor(metric.status)}`}>
                      {metric.status}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      metric.status === 'excellent' ? 'bg-green-500' :
                      metric.status === 'good' ? 'bg-blue-500' :
                      metric.status === 'warning' ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                    style={{ width: `${metric.value}%` }}
                  ></div>
                </div>
                <div className="text-xs text-slate-400">
                  Threshold: {metric.threshold}% | Current: {metric.value}%
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sync Schedule */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Synchronization Schedule</h3>
          <div className="space-y-4">
            {syncSchedule.map((sync, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                <div>
                  <p className="text-white font-medium">{sync.source}</p>
                  <p className="text-slate-400 text-sm">{sync.frequency}</p>
                </div>
                <div className="text-right">
                  <p className="text-white text-sm">Next: {sync.nextSync}</p>
                  <div className="flex items-center space-x-1">
                    <div className={`w-2 h-2 rounded-full ${
                      sync.status === 'active' ? 'bg-green-400 animate-pulse' : 'bg-blue-400'
                    }`}></div>
                    <span className="text-slate-400 text-xs">{sync.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataIntegration;