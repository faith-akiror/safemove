import { useState, useEffect } from 'react';
import { AlertTriangle, Users, MapPin, Clock, Shield, Star, DollarSign, Activity, TrendingUp, Eye, CheckCircle, XCircle, Navigation, Phone, MessageCircle } from 'lucide-react';

export default function AdminDashboardPage() {
  const [activeAlerts, setActiveAlerts] = useState([]);
  const [onlineDrivers, setOnlineDrivers] = useState([]);
  const [recentTrips, setRecentTrips] = useState([]);
  const [pendingVerifications, setPendingVerifications] = useState([]);
  const [dashboardStats, setDashboardStats] = useState({});
  const [selectedTrip, setSelectedTrip] = useState(null);

  // Load dashboard data
  useEffect(() => {
    loadDashboardData();
    
    // Set up real-time updates (in real app would use WebSockets)
    const interval = setInterval(loadDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    // Mock data - in real app would fetch from APIs
    setActiveAlerts([
      {
        id: '1',
        user_name: 'Sarah Nakato',
        user_phone: '+256701234567',
        alert_type: 'emergency',
        location_lat: 0.3476,
        location_lng: 32.5825,
        message: 'Emergency assistance needed',
        created_at: new Date(Date.now() - 300000).toISOString(), // 5 minutes ago
        booking_id: 'SM1729123456',
        transport_mode: 'boda'
      },
      {
        id: '2',
        user_name: 'James Okello',
        user_phone: '+256701234568',
        alert_type: 'emergency',
        location_lat: 0.3344,
        location_lng: 32.5811,
        message: 'Vehicle breakdown - need help',
        created_at: new Date(Date.now() - 120000).toISOString(), // 2 minutes ago
        booking_id: 'SM1729123457',
        transport_mode: 'taxi'
      }
    ]);

    setOnlineDrivers([
      {
        id: '1',
        name: 'Peter Mugisha',
        transport_mode: 'boda',
        current_lat: 0.3476,
        current_lng: 32.5825,
        rating: 4.8,
        active_trips: 1,
        last_ping: new Date().toISOString()
      },
      {
        id: '2',
        name: 'Mary Atim',
        transport_mode: 'taxi',
        current_lat: 0.3344,
        current_lng: 32.5811,
        rating: 4.9,
        active_trips: 0,
        last_ping: new Date().toISOString()
      },
      {
        id: '3',
        name: 'John Ssebunya',
        transport_mode: 'train',
        current_lat: 0.3290,
        current_lng: 32.5665,
        rating: 4.7,
        active_trips: 45, // train conductor with passenger manifest
        last_ping: new Date().toISOString()
      }
    ]);

    setRecentTrips([
      {
        id: '1',
        booking_id: 'SM1729123460',
        transport_mode: 'boda',
        rider_name: 'Grace Nakato',
        driver_name: 'Peter Mugisha',
        pickup_location: 'Kampala Central',
        destination_location: 'Makerere University',
        status: 'in_progress',
        total_fare_ugx: 6000,
        created_at: new Date(Date.now() - 600000).toISOString()
      },
      {
        id: '2',
        booking_id: 'SM1729123461',
        transport_mode: 'train',
        rider_name: 'David Okot',
        conductor_name: 'John Ssebunya',
        origin_station_name: 'Kampala Central',
        destination_station_name: 'Gulu Station',
        status: 'in_progress',
        total_fare_ugx: 25000,
        created_at: new Date(Date.now() - 7200000).toISOString()
      }
    ]);

    setPendingVerifications([
      {
        id: '1',
        user_name: 'Michael Wafula',
        role: 'driver',
        document_type: 'drivers_license',
        transport_mode: 'taxi',
        created_at: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: '2',
        user_name: 'Catherine Amule',
        role: 'conductor',
        document_type: 'national_id',
        transport_mode: 'bus',
        created_at: new Date(Date.now() - 172800000).toISOString()
      }
    ]);

    setDashboardStats({
      totalTripsToday: 247,
      totalRevenueToday: 3250000,
      activeDrivers: 156,
      activeConductors: 23,
      pendingSOS: 2,
      completedTrips: 198,
      averageRating: 4.7,
      responseTime: '2.3 min'
    });
  };

  const handleRespondToSOS = async (alertId) => {
    if (confirm('Mark this SOS alert as responded to?')) {
      setActiveAlerts(prev => prev.filter(alert => alert.id !== alertId));
      alert('SOS response logged. Emergency services have been notified.');
    }
  };

  const handleVerifyDocument = async (verificationId, approved) => {
    const action = approved ? 'approve' : 'reject';
    if (confirm(`${action.charAt(0).toUpperCase() + action.slice(1)} this verification?`)) {
      setPendingVerifications(prev => prev.filter(v => v.id !== verificationId));
      alert(`Document verification ${action}d successfully.`);
    }
  };

  const viewTripDetails = (trip) => {
    setSelectedTrip(trip);
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / 60000);
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <h1 className="text-xl font-semibold text-gray-900">SafeMove Admin Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">Real-time monitoring</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* SOS Alert Banner */}
        {activeAlerts.length > 0 && (
          <div className="bg-red-50 border-l-4 border-red-600 rounded-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="w-8 h-8 text-red-600 animate-pulse" />
                <h2 className="text-xl font-bold text-red-900">
                  🚨 ACTIVE SOS ALERTS ({activeAlerts.length})
                </h2>
              </div>
            </div>
            
            <div className="space-y-4">
              {activeAlerts.map((alert) => (
                <div key={alert.id} className="bg-white border border-red-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                          <span className="text-red-600 font-semibold text-sm">
                            {alert.user_name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{alert.user_name}</h3>
                          <p className="text-sm text-gray-600">{alert.user_phone}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                        <div>
                          <p className="text-sm text-gray-600">Trip Details</p>
                          <p className="font-medium">{alert.booking_id} ({alert.transport_mode})</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Message</p>
                          <p className="font-medium">{alert.message}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Time</p>
                          <p className="font-medium text-red-600">{formatTimeAgo(alert.created_at)}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2 ml-4">
                      <button
                        onClick={() => window.open(`https://maps.google.com?q=${alert.location_lat},${alert.location_lng}`, '_blank')}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 flex items-center space-x-2"
                      >
                        <MapPin className="w-4 h-4" />
                        <span>View Location</span>
                      </button>
                      <button
                        onClick={() => handleRespondToSOS(alert.id)}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700"
                      >
                        Mark Responded
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today's Trips</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardStats.totalTripsToday}</p>
                <p className="text-sm text-green-600">+12% from yesterday</p>
              </div>
              <Activity className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today's Revenue</p>
                <p className="text-2xl font-bold text-gray-900">UGX {dashboardStats.totalRevenueToday?.toLocaleString()}</p>
                <p className="text-sm text-green-600">+8% from yesterday</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Drivers</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardStats.activeDrivers}</p>
                <p className="text-sm text-blue-600">{dashboardStats.activeConductors} conductors online</p>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Response Time</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardStats.responseTime}</p>
                <p className="text-sm text-gray-600">Rating: {dashboardStats.averageRating} ⭐</p>
              </div>
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Trips */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border">
              <div className="p-6 border-b">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Live Trip Monitor</h2>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-600">Live</span>
                  </div>
                </div>
              </div>
              
              <div className="divide-y max-h-96 overflow-y-auto">
                {recentTrips.map((trip) => (
                  <div key={trip.id} className="p-6 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-2xl">
                            {trip.transport_mode === 'boda' ? '🛵' : 
                             trip.transport_mode === 'taxi' ? '🚕' : 
                             trip.transport_mode === 'train' ? '🚆' : '🚌'}
                          </span>
                          <div>
                            <h3 className="font-semibold text-gray-900">{trip.booking_id}</h3>
                            <p className="text-sm text-gray-600">
                              {trip.rider_name} • {trip.driver_name || trip.conductor_name}
                            </p>
                          </div>
                        </div>
                        
                        <div className="text-sm text-gray-600 mb-2">
                          {trip.pickup_location || trip.origin_station_name} → {trip.destination_location || trip.destination_station_name}
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            trip.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                            trip.status === 'completed' ? 'bg-green-100 text-green-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {trip.status.replace('_', ' ')}
                          </span>
                          <span className="text-sm text-green-600 font-medium">
                            UGX {trip.total_fare_ugx.toLocaleString()}
                          </span>
                          <span className="text-xs text-gray-500">
                            {formatTimeAgo(trip.created_at)}
                          </span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => viewTripDetails(trip)}
                        className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-blue-700"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Online Drivers Map */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Online Drivers ({onlineDrivers.length})
              </h3>
              
              <div className="space-y-3">
                {onlineDrivers.map((driver) => (
                  <div key={driver.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-600 font-semibold text-sm">
                          {driver.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{driver.name}</h4>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <span>{driver.transport_mode}</span>
                          <span>•</span>
                          <span>{driver.rating} ⭐</span>
                          <span>•</span>
                          <span>{driver.active_trips} active</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => window.open(`https://maps.google.com?q=${driver.current_lat},${driver.current_lng}`, '_blank')}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg"
                      >
                        <MapPin className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending Verifications */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Pending Verifications ({pendingVerifications.length})
              </h3>
              
              <div className="space-y-3">
                {pendingVerifications.map((verification) => (
                  <div key={verification.id} className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{verification.user_name}</h4>
                        <p className="text-sm text-gray-600">
                          {verification.role} • {verification.transport_mode}
                        </p>
                        <p className="text-sm text-gray-600">
                          {verification.document_type.replace('_', ' ')}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {formatTimeAgo(verification.created_at)}
                        </p>
                      </div>
                      
                      <div className="flex space-x-2 ml-3">
                        <button
                          onClick={() => handleVerifyDocument(verification.id, true)}
                          className="p-2 text-green-600 hover:bg-green-100 rounded-lg"
                          title="Approve"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleVerifyDocument(verification.id, false)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg"
                          title="Reject"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              
              <div className="space-y-3">
                <a 
                  href="/admin/pricing"
                  className="w-full bg-blue-100 text-blue-700 py-3 px-4 rounded-lg font-medium hover:bg-blue-200 transition-colors block text-center"
                >
                  Manage Fixed Rates
                </a>
                <a 
                  href="/admin/verifications"
                  className="w-full bg-purple-100 text-purple-700 py-3 px-4 rounded-lg font-medium hover:bg-purple-200 transition-colors block text-center"
                >
                  Review Documents
                </a>
                <a 
                  href="/admin/reports"
                  className="w-full bg-green-100 text-green-700 py-3 px-4 rounded-lg font-medium hover:bg-green-200 transition-colors block text-center"
                >
                  Generate Reports
                </a>
                <a 
                  href="/admin/ussd"
                  className="w-full bg-orange-100 text-orange-700 py-3 px-4 rounded-lg font-medium hover:bg-orange-200 transition-colors block text-center"
                >
                  USSD Management
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Trip Details Modal */}
      {selectedTrip && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900">Trip Details</h3>
              <button
                onClick={() => setSelectedTrip(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Booking ID</p>
                  <p className="font-medium">{selectedTrip.booking_id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Transport Mode</p>
                  <p className="font-medium">{selectedTrip.transport_mode}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Rider</p>
                  <p className="font-medium">{selectedTrip.rider_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Driver/Conductor</p>
                  <p className="font-medium">{selectedTrip.driver_name || selectedTrip.conductor_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Route</p>
                  <p className="font-medium">
                    {selectedTrip.pickup_location || selectedTrip.origin_station_name} → {selectedTrip.destination_location || selectedTrip.destination_station_name}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Fare</p>
                  <p className="font-medium text-green-600">UGX {selectedTrip.total_fare_ugx.toLocaleString()}</p>
                </div>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setSelectedTrip(null)}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200"
                >
                  Close
                </button>
                <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700">
                  View Full Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}