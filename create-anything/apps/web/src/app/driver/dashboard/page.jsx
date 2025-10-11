import { useState } from 'react';
import { MapPin, Clock, Shield, Star, DollarSign, User, Phone, MessageCircle, Navigation } from 'lucide-react';

export default function DriverDashboardPage() {
  const [isOnline, setIsOnline] = useState(true);
  const [activeTrip, setActiveTrip] = useState(null);

  // Sample trip requests with fixed rates
  const tripRequests = [
    {
      id: 1,
      riderName: 'Sarah K.',
      riderRating: 4.9,
      pickup: 'Kampala Central',
      destination: 'Entebbe Airport',
      distance: '42 km',
      estimatedTime: '45 min',
      mode: 'taxi',
      modeIcon: '🚕',
      fixedFare: 15000,
      addOns: [
        { name: 'Luggage Assistance', price: 1500 }
      ],
      totalFare: 16500,
      platformFee: 2475, // 15% of total
      netPay: 14025,
      tags: ['Child on board', 'Airport pickup'],
      requestTime: '2 min ago'
    },
    {
      id: 2,
      riderName: 'James M.',
      riderRating: 4.7,
      pickup: 'Nakasero',
      destination: 'Makerere University',
      distance: '8 km',
      estimatedTime: '15 min',
      mode: 'boda',
      modeIcon: '🛵',
      fixedFare: 5000,
      addOns: [
        { name: 'Safety Helmet', price: 1000 }
      ],
      totalFare: 6000,
      platformFee: 900,
      netPay: 5100,
      tags: ['Helmet required'],
      requestTime: '5 min ago'
    }
  ];

  const todaysEarnings = {
    totalTrips: 8,
    totalEarnings: 125000,
    platformFees: 18750,
    netEarnings: 106250,
    averageFare: 15625
  };

  const handleAcceptTrip = (tripId) => {
    const trip = tripRequests.find(t => t.id === tripId);
    setActiveTrip(trip);
  };

  const handleDeclineTrip = (tripId) => {
    // Handle trip decline
    console.log('Declined trip:', tripId);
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
              <h1 className="text-xl font-semibold text-gray-900">Driver Dashboard</h1>
            </div>
            
            {/* Online/Offline Toggle */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Status:</span>
                <button
                  onClick={() => setIsOnline(!isOnline)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    isOnline ? 'bg-green-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      isOnline ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
                <span className={`text-sm font-medium ${isOnline ? 'text-green-600' : 'text-gray-500'}`}>
                  {isOnline ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Active Trip (if any) */}
            {activeTrip && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-blue-900">Active Trip</h2>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    In Progress
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-medium text-blue-900 mb-2">Trip Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <div className="text-lg">{activeTrip.modeIcon}</div>
                        <span className="text-blue-700">{activeTrip.pickup} → {activeTrip.destination}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-blue-600" />
                        <span className="text-blue-700">{activeTrip.estimatedTime} • {activeTrip.distance}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-blue-900 mb-2">Rider</h3>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-blue-900">{activeTrip.riderName}</p>
                        <div className="flex items-center space-x-1">
                          <Star className="w-3 h-3 text-yellow-500" />
                          <span className="text-xs text-blue-700">{activeTrip.riderRating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-3 mt-4">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700">
                    <Navigation className="w-4 h-4 inline mr-2" />
                    Navigate
                  </button>
                  <button className="bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700">
                    <Phone className="w-4 h-4" />
                  </button>
                  <button className="bg-gray-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-700">
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Trip Requests */}
            <div className="bg-white rounded-xl shadow-sm border">
              <div className="p-6 border-b">
                <h2 className="text-lg font-semibold text-gray-900">Trip Requests</h2>
                <p className="text-sm text-gray-600 mt-1">Fixed rate trips available in your area</p>
              </div>
              
              <div className="divide-y">
                {tripRequests.map((trip) => (
                  <div key={trip.id} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                          <User className="w-6 h-6 text-gray-600" />
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{trip.riderName}</h3>
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400" />
                              <span className="text-sm text-gray-600 ml-1">{trip.riderRating}</span>
                            </div>
                            <span className="text-gray-300">•</span>
                            <span className="text-sm text-gray-500">{trip.requestTime}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-lg">{trip.modeIcon}</div>
                        <div className="text-xs text-gray-500">{trip.distance}</div>
                      </div>
                    </div>

                    {/* Route */}
                    <div className="mb-4">
                      <div className="flex items-center space-x-3 text-sm">
                        <div className="flex flex-col items-center">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <div className="w-0.5 h-6 bg-gray-300"></div>
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">{trip.pickup}</div>
                          <div className="text-gray-500 mt-2">{trip.destination}</div>
                        </div>
                        <div className="text-right text-gray-500">
                          <div>{trip.estimatedTime}</div>
                        </div>
                      </div>
                    </div>

                    {/* Fixed Rate Fare Details */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <Shield className="w-5 h-5 text-green-600" />
                          <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                            Fixed Rate ✅
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-semibold text-green-900">
                            UGX {trip.totalFare.toLocaleString()}
                          </div>
                          <div className="text-xs text-green-700">Total Fare</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-green-700">Base Fare</span>
                          <span className="font-medium">UGX {trip.fixedFare.toLocaleString()}</span>
                        </div>
                        {trip.addOns.map((addon, index) => (
                          <div key={index} className="flex justify-between">
                            <span className="text-green-700">{addon.name}</span>
                            <span className="font-medium">+UGX {addon.price.toLocaleString()}</span>
                          </div>
                        ))}
                        <div className="border-t border-green-200 pt-2">
                          <div className="flex justify-between">
                            <span className="text-green-700">Platform Fee (15%)</span>
                            <span className="font-medium">-UGX {trip.platformFee.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between font-semibold">
                            <span className="text-green-800">Your Earnings</span>
                            <span className="text-green-800">UGX {trip.netPay.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Tags */}
                    {trip.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {trip.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleAcceptTrip(trip.id)}
                        className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                      >
                        Accept Trip
                      </button>
                      <button
                        onClick={() => handleDeclineTrip(trip.id)}
                        className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Today's Earnings */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Earnings</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Trips</span>
                  <span className="font-semibold">{todaysEarnings.totalTrips}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Gross Earnings</span>
                  <span className="font-semibold">UGX {todaysEarnings.totalEarnings.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Platform Fees</span>
                  <span className="font-semibold text-red-600">-UGX {todaysEarnings.platformFees.toLocaleString()}</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between">
                    <span className="text-gray-900 font-semibold">Net Earnings</span>
                    <span className="font-bold text-green-600 text-lg">
                      UGX {todaysEarnings.netEarnings.toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="text-sm text-blue-700">
                    Average fare: UGX {todaysEarnings.averageFare.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Fixed Rate Benefits */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-green-900 mb-4">Fixed Rate Benefits</h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-900">No Fare Disputes</h4>
                    <p className="text-sm text-green-700">Fare is agreed upfront</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <DollarSign className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-900">Predictable Earnings</h4>
                    <p className="text-sm text-green-700">Know exactly what you'll earn</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-900">Faster Payments</h4>
                    <p className="text-sm text-green-700">No waiting for fare calculations</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              
              <div className="space-y-3">
                <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  View Earnings History
                </button>
                <button className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                  Update Availability
                </button>
                <button className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                  Vehicle Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}