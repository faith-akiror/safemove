import { useState } from 'react';
import { Plus, Edit, Trash2, Save, X, MapPin, Clock, DollarSign, BarChart3, Settings } from 'lucide-react';

export default function AdminPricingPage() {
  const [activeTab, setActiveTab] = useState('routes');
  const [editingRoute, setEditingRoute] = useState(null);
  const [showAddRoute, setShowAddRoute] = useState(false);

  // Sample fixed rate data
  const [routes, setRoutes] = useState([
    {
      id: 1,
      pickup: 'Kampala Central',
      destination: 'Entebbe Airport',
      distance: '42 km',
      modes: {
        boda: { base: 8000, helmet: 1000 },
        taxi: { base: 15000, premium: 2000, assistance: 1500 },
        car: { base: 20000, premium: 3000, assistance: 1500 },
        bus: { base: 6000, express: 1000 },
        train: { base: 12000, firstClass: 5000 }
      },
      zone: 'Airport',
      active: true,
      lastUpdated: '2024-10-08'
    },
    {
      id: 2,
      pickup: 'Nakasero',
      destination: 'Makerere University',
      distance: '8 km',
      modes: {
        boda: { base: 5000, helmet: 1000 },
        taxi: { base: 8000, premium: 1500 },
        car: { base: 12000, premium: 2000 },
        bus: { base: 2500 }
      },
      zone: 'Urban',
      active: true,
      lastUpdated: '2024-10-07'
    }
  ]);

  const [zones, setZones] = useState([
    { id: 1, name: 'Urban', multiplier: 1.0, description: 'City center areas' },
    { id: 2, name: 'Suburban', multiplier: 1.2, description: 'Residential areas' },
    { id: 3, name: 'Airport', multiplier: 1.5, description: 'Airport routes' },
    { id: 4, name: 'Rural', multiplier: 0.8, description: 'Rural and remote areas' }
  ]);

  const transportModes = [
    { id: 'boda', name: 'Boda', icon: '🛵' },
    { id: 'taxi', name: 'Taxi', icon: '🚕' },
    { id: 'car', name: 'Car', icon: '🚗' },
    { id: 'bus', name: 'Bus', icon: '🚌' },
    { id: 'train', name: 'Train', icon: '🚆' }
  ];

  const addOnOptions = {
    helmet: { name: 'Safety Helmet', modes: ['boda'] },
    premium: { name: 'Premium Service', modes: ['taxi', 'car'] },
    assistance: { name: 'Luggage Assistance', modes: ['taxi', 'car', 'bus'] },
    express: { name: 'Express Service', modes: ['bus'] },
    firstClass: { name: 'First Class', modes: ['train'] }
  };

  // Analytics data
  const analytics = {
    totalRoutes: routes.length,
    activeRoutes: routes.filter(r => r.active).length,
    averageFare: 12500,
    totalBookings: 1250,
    revenueToday: 15625000,
    topRoute: 'Kampala Central → Entebbe Airport'
  };

  const handleSaveRoute = (routeData) => {
    if (editingRoute) {
      setRoutes(routes.map(r => r.id === editingRoute.id ? { ...routeData, id: editingRoute.id } : r));
      setEditingRoute(null);
    } else {
      setRoutes([...routes, { ...routeData, id: Date.now() }]);
      setShowAddRoute(false);
    }
  };

  const handleDeleteRoute = (routeId) => {
    if (confirm('Are you sure you want to delete this route?')) {
      setRoutes(routes.filter(r => r.id !== routeId));
    }
  };

  const RouteForm = ({ route, onSave, onCancel }) => {
    const [formData, setFormData] = useState(route || {
      pickup: '',
      destination: '',
      distance: '',
      zone: 'Urban',
      modes: {},
      active: true
    });

    const handleModeChange = (mode, field, value) => {
      setFormData(prev => ({
        ...prev,
        modes: {
          ...prev.modes,
          [mode]: {
            ...prev.modes[mode],
            [field]: parseInt(value) || 0
          }
        }
      }));
    };

    return (
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {route ? 'Edit Route' : 'Add New Route'}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Pickup Location</label>
            <input
              type="text"
              value={formData.pickup}
              onChange={(e) => setFormData(prev => ({ ...prev, pickup: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter pickup location"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
            <input
              type="text"
              value={formData.destination}
              onChange={(e) => setFormData(prev => ({ ...prev, destination: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter destination"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Distance</label>
            <input
              type="text"
              value={formData.distance}
              onChange={(e) => setFormData(prev => ({ ...prev, distance: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., 15 km"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Zone</label>
            <select
              value={formData.zone}
              onChange={(e) => setFormData(prev => ({ ...prev, zone: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {zones.map(zone => (
                <option key={zone.id} value={zone.name}>{zone.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Transport Mode Pricing */}
        <div className="mb-6">
          <h4 className="text-md font-medium text-gray-900 mb-4">Fixed Rates by Transport Mode</h4>
          <div className="space-y-4">
            {transportModes.map(mode => (
              <div key={mode.id} className="border rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-xl">{mode.icon}</span>
                  <h5 className="font-medium text-gray-900">{mode.name}</h5>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Base Fare (UGX)</label>
                    <input
                      type="number"
                      value={formData.modes[mode.id]?.base || ''}
                      onChange={(e) => handleModeChange(mode.id, 'base', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                      placeholder="0"
                    />
                  </div>
                  
                  {Object.entries(addOnOptions).map(([addon, config]) => {
                    if (!config.modes.includes(mode.id)) return null;
                    return (
                      <div key={addon}>
                        <label className="block text-xs font-medium text-gray-600 mb-1">
                          {config.name} (UGX)
                        </label>
                        <input
                          type="number"
                          value={formData.modes[mode.id]?.[addon] || ''}
                          onChange={(e) => handleModeChange(mode.id, addon, e.target.value)}
                          className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                          placeholder="0"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={() => onSave(formData)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700"
          >
            <Save className="w-4 h-4 inline mr-2" />
            Save Route
          </button>
          <button
            onClick={onCancel}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200"
          >
            <X className="w-4 h-4 inline mr-2" />
            Cancel
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <h1 className="text-xl font-semibold text-gray-900">Admin - Fixed Rate Management</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Routes</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.totalRoutes}</p>
              </div>
              <MapPin className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Routes</p>
                <p className="text-2xl font-bold text-green-600">{analytics.activeRoutes}</p>
              </div>
              <Settings className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Average Fare</p>
                <p className="text-2xl font-bold text-gray-900">UGX {analytics.averageFare.toLocaleString()}</p>
              </div>
              <DollarSign className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today's Revenue</p>
                <p className="text-2xl font-bold text-gray-900">UGX {(analytics.revenueToday / 1000000).toFixed(1)}M</p>
              </div>
              <BarChart3 className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-sm border mb-8">
          <div className="border-b">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('routes')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'routes'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Route Management
              </button>
              <button
                onClick={() => setActiveTab('zones')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'zones'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Zone Pricing
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'analytics'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Analytics
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* Route Management Tab */}
            {activeTab === 'routes' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-gray-900">Fixed Rate Routes</h2>
                  <button
                    onClick={() => setShowAddRoute(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700"
                  >
                    <Plus className="w-4 h-4 inline mr-2" />
                    Add Route
                  </button>
                </div>

                {(showAddRoute || editingRoute) && (
                  <RouteForm
                    route={editingRoute}
                    onSave={handleSaveRoute}
                    onCancel={() => {
                      setShowAddRoute(false);
                      setEditingRoute(null);
                    }}
                  />
                )}

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Route
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Distance
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Zone
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Fixed Rates (UGX)
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {routes.map((route) => (
                        <tr key={route.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">
                                {route.pickup} → {route.destination}
                              </div>
                              <div className="text-sm text-gray-500">
                                Updated: {route.lastUpdated}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {route.distance}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {route.zone}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-wrap gap-1">
                              {Object.entries(route.modes).map(([mode, pricing]) => (
                                <span
                                  key={mode}
                                  className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800"
                                >
                                  {transportModes.find(m => m.id === mode)?.icon} {pricing.base?.toLocaleString()}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              route.active
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {route.active ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => setEditingRoute(route)}
                                className="text-blue-600 hover:text-blue-900"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteRoute(route.id)}
                                className="text-red-600 hover:text-red-900"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Zone Pricing Tab */}
            {activeTab === 'zones' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Zone-Based Pricing</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {zones.map((zone) => (
                    <div key={zone.id} className="bg-gray-50 rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-medium text-gray-900">{zone.name}</h3>
                          <p className="text-sm text-gray-600">{zone.description}</p>
                        </div>
                        <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
                          {zone.multiplier}x
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Base multiplier:</span>
                          <span className="font-medium">{zone.multiplier}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Example (5000 base):</span>
                          <span className="font-medium">UGX {(5000 * zone.multiplier).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Fixed Rate Analytics</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="font-medium text-gray-900 mb-4">Top Performing Routes</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Kampala → Entebbe</span>
                        <span className="font-medium">UGX 2.1M</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Nakasero → Makerere</span>
                        <span className="font-medium">UGX 850K</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">City Center → Airport</span>
                        <span className="font-medium">UGX 720K</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="font-medium text-gray-900 mb-4">Mode Performance</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">🚕 Taxi</span>
                        <span className="font-medium">45% of bookings</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">🛵 Boda</span>
                        <span className="font-medium">30% of bookings</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">🚗 Car</span>
                        <span className="font-medium">15% of bookings</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">🚌 Bus</span>
                        <span className="font-medium">8% of bookings</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">🚆 Train</span>
                        <span className="font-medium">2% of bookings</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}