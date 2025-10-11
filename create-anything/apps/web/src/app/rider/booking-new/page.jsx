import { useState, useEffect } from 'react';
import { MapPin, Clock, Shield, Star, Volume2, Users, Phone, MessageCircle, Navigation, QrCode, Ticket, User, Plus, AlertTriangle, Heart, ArrowLeft } from 'lucide-react';

export default function RiderBookingNewPage() {
  const [selectedMode, setSelectedMode] = useState('boda');
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [currentTrip, setCurrentTrip] = useState(null);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [familyMembers, setFamilyMembers] = useState([]);
  const [selectedPassengers, setSelectedPassengers] = useState([]);
  const [stations, setStations] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [departureDate, setDepartureDate] = useState('');
  const [departureTime, setDepartureTime] = useState('');
  const [serviceClass, setServiceClass] = useState('standard');
  const [fareAddons, setFareAddons] = useState([]);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [showTrainBooking, setShowTrainBooking] = useState(false);
  const [showTicket, setShowTicket] = useState(false);
  const [ticketData, setTicketData] = useState(null);

  const transportModes = [
    { id: 'boda', name: 'Boda', icon: '🛵', description: 'Quick & affordable', basefare: 5000 },
    { id: 'taxi', name: 'Taxi', icon: '🚕', description: 'Comfortable ride', basefare: 15000 },
    { id: 'car', name: 'Car', icon: '🚗', description: 'Premium service', basefare: 25000 },
    { id: 'bus', name: 'Bus', icon: '🚌', description: 'Budget friendly', basefare: 8000 },
    { id: 'train', name: 'Train', icon: '🚆', description: 'Long distance', basefare: 25000 },
  ];

  // Load data on component mount
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    // Load stations
    setStations([
      { id: '1', name: 'Kampala Central', code: 'KLA', transport_modes: ['train', 'bus'] },
      { id: '2', name: 'Entebbe Airport', code: 'EBB', transport_modes: ['train', 'bus'] },
      { id: '3', name: 'Gulu Station', code: 'GUL', transport_modes: ['train'] },
      { id: '4', name: 'Mbarara Central', code: 'MBR', transport_modes: ['train'] },
      { id: '5', name: 'Jinja Station', code: 'JIN', transport_modes: ['train'] },
    ]);

    // Load fare addons
    setFareAddons([
      { id: '1', name: 'Safety Helmet', price_ugx: 1000, icon: '🪖', transport_modes: ['boda'] },
      { id: '2', name: 'Child Assistance', price_ugx: 1500, icon: '👶', transport_modes: ['taxi', 'car', 'bus', 'train'] },
      { id: '3', name: 'Elderly Assistance', price_ugx: 2000, icon: '👴', transport_modes: ['taxi', 'car', 'bus', 'train'] },
      { id: '4', name: 'Luggage Assistance', price_ugx: 1500, icon: '🧳', transport_modes: ['taxi', 'car', 'train'] },
      { id: '5', name: 'Premium Service', price_ugx: 3000, icon: '⭐', transport_modes: ['car', 'train'] },
      { id: '6', name: 'WiFi Access', price_ugx: 2000, icon: '📶', transport_modes: ['bus', 'train'] },
    ]);

    // Load family members
    setFamilyMembers([
      { id: '1', name: 'Sarah (Daughter)', age_group: 'child', special_needs: ['child_seat'] },
      { id: '2', name: 'Grandma Mary', age_group: 'elderly', special_needs: ['assistance'] },
    ]);
  };

  const handleModeSelect = (mode) => {
    setSelectedMode(mode);
    if (mode === 'train' || mode === 'bus') {
      setShowTrainBooking(true);
      loadRoutes(mode);
    } else {
      setShowTrainBooking(false);
    }
  };

  const loadRoutes = async (transportMode) => {
    // Mock routes data
    const mockRoutes = [
      {
        id: '1',
        name: 'Northern Line',
        transport_mode: 'train',
        origin_station_name: 'Kampala Central',
        destination_station_name: 'Gulu Station',
        base_fare_ugx: 25000,
        estimated_duration_minutes: 480
      },
      {
        id: '2',
        name: 'Western Line',
        transport_mode: 'train',
        origin_station_name: 'Kampala Central',
        destination_station_name: 'Mbarara Central',
        base_fare_ugx: 20000,
        estimated_duration_minutes: 360
      },
      {
        id: '3',
        name: 'Kampala-Entebbe Express',
        transport_mode: 'bus',
        origin_station_name: 'Kampala Central',
        destination_station_name: 'Entebbe Airport',
        base_fare_ugx: 8000,
        estimated_duration_minutes: 45
      }
    ];
    
    setRoutes(mockRoutes.filter(r => r.transport_mode === transportMode));
  };

  const calculateFare = () => {
    const mode = transportModes.find(m => m.id === selectedMode);
    let baseFare = selectedRoute?.base_fare_ugx || mode?.basefare || 0;
    
    if (serviceClass === 'first' && selectedMode === 'train') {
      baseFare = Math.round(baseFare * 1.5);
    }
    
    const addonCharges = selectedAddons.reduce((sum, addonId) => {
      const addon = fareAddons.find(a => a.id === addonId);
      return sum + (addon?.price_ugx || 0);
    }, 0);
    
    return baseFare + addonCharges;
  };

  const handleBookTrip = async () => {
    const tripData = {
      rider_id: 'mock-user-id',
      transport_mode: selectedMode,
      pickup_location: pickup,
      destination_location: destination,
      route_id: selectedRoute?.id,
      scheduled_departure: departureDate && departureTime ? `${departureDate}T${departureTime}` : null,
      service_class: serviceClass,
      passenger_count: selectedPassengers.length + 1,
      addon_services: selectedAddons,
      special_requirements: getSpecialRequirements(),
      payment_method: 'cash'
    };

    // Mock booking - in real app would call API
    const mockBooking = {
      id: 'trip-' + Date.now(),
      booking_id: `SM${Date.now()}`,
      ...tripData,
      status: 'pending',
      qr_code_url: selectedMode === 'train' ? `/api/trips/mock/qr` : null,
      total_fare_ugx: calculateFare()
    };

    if (selectedMode === 'train' || selectedMode === 'bus') {
      setTicketData(mockBooking);
      setShowTicket(true);
    } else {
      setCurrentTrip(mockBooking);
    }

    speakText('Your trip has been booked successfully');
  };

  const getSpecialRequirements = () => {
    const requirements = [];
    selectedPassengers.forEach(passengerId => {
      const passenger = familyMembers.find(f => f.id === passengerId);
      if (passenger) {
        requirements.push(...passenger.special_needs);
        if (passenger.age_group === 'child') requirements.push('Child on board');
        if (passenger.age_group === 'elderly') requirements.push('Elderly assistance needed');
      }
    });
    return [...new Set(requirements)];
  };

  const speakText = (text) => {
    if (voiceEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      speechSynthesis.speak(utterance);
    }
  };

  const triggerSOS = async () => {
    if (confirm('Send emergency alert? This will notify authorities and your emergency contacts.')) {
      // Mock SOS - in real app would call API
      alert('🚨 EMERGENCY ALERT SENT!\nHelp is on the way.\nCall 999 for immediate police assistance.');
      speakText('Emergency alert sent. Help is on the way.');
    }
  };

  const shareTrip = () => {
    const shareText = `I'm traveling with SafeMove. Track my trip: ${window.location.origin}/track/mock-token`;
    if (navigator.share) {
      navigator.share({ text: shareText });
    } else {
      navigator.clipboard.writeText(shareText);
      alert('Trip sharing link copied to clipboard!');
    }
  };

  const availableAddons = fareAddons.filter(addon => 
    addon.transport_modes.includes(selectedMode)
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <a href="/" className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="w-5 h-5" />
              </a>
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <h1 className="text-xl font-semibold text-gray-900">SafeMove Booking</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Voice Toggle */}
              <button
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className={`p-2 rounded-lg transition-colors ${
                  voiceEnabled ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'
                }`}
                title="Toggle voice assistance"
              >
                <Volume2 className="w-5 h-5" />
              </button>
              
              {/* Family Members */}
              <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600">
                <Users className="w-5 h-5" />
                <span className="text-sm">{familyMembers.length} Family</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Current Trip Display */}
        {currentTrip && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-blue-900">Your Trip</h2>
              <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {currentTrip.status === 'pending' ? 'Finding Driver...' : currentTrip.status}
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h3 className="font-medium text-blue-900 mb-2">Trip Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="text-lg">{transportModes.find(m => m.id === currentTrip.transport_mode)?.icon}</div>
                    <span className="text-blue-700">{currentTrip.pickup_location} → {currentTrip.destination_location}</span>
                  </div>
                  <div className="text-blue-700">Booking ID: {currentTrip.booking_id}</div>
                  <div className="text-blue-700">Fare: UGX {currentTrip.total_fare_ugx?.toLocaleString()} (Fixed)</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <button 
                  onClick={shareTrip}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700"
                >
                  <MessageCircle className="w-4 h-4 inline mr-2" />
                  Share Trip
                </button>
                <button
                  onClick={() => setCurrentTrip(null)}
                  className="w-full bg-gray-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-700"
                >
                  Cancel Trip
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Train/Bus Ticket Display */}
        {showTicket && ticketData && (
          <div className="bg-white border rounded-xl p-6 mb-8 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Your Ticket</h2>
              <QrCode className="w-8 h-8 text-gray-600" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Journey Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Booking ID:</span>
                    <span className="font-medium">{ticketData.booking_id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Route:</span>
                    <span className="font-medium">{selectedRoute?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">From:</span>
                    <span className="font-medium">{selectedRoute?.origin_station_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">To:</span>
                    <span className="font-medium">{selectedRoute?.destination_station_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date & Time:</span>
                    <span className="font-medium">{departureDate} {departureTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Class:</span>
                    <span className="font-medium">{serviceClass === 'first' ? 'First Class' : 'Standard'}</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span className="text-gray-900">Total Fare:</span>
                    <span className="text-green-600">UGX {ticketData.total_fare_ugx?.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="w-32 h-32 bg-white border-2 border-dashed border-gray-300 rounded-lg mx-auto mb-3 flex items-center justify-center">
                  <QrCode className="w-16 h-16 text-gray-400" />
                </div>
                <p className="text-sm text-gray-600">QR Code for boarding</p>
                <p className="text-xs text-gray-500 mt-1">Show this to conductor</p>
              </div>
            </div>
            
            <div className="mt-6 flex space-x-3">
              <button 
                onClick={shareTrip}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700"
              >
                Share Ticket
              </button>
              <button
                onClick={() => setShowTicket(false)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Booking Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Book Your Journey</h2>

              {/* Transport Mode Selection */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Choose Transport Mode
                </label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {transportModes.map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => handleModeSelect(mode.id)}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        selectedMode === mode.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-2xl mb-2">{mode.icon}</div>
                      <div className="font-medium text-gray-900">{mode.name}</div>
                      <div className="text-xs text-gray-500">{mode.description}</div>
                      <div className="text-xs text-green-600 font-medium mt-1">
                        UGX {mode.basefare.toLocaleString()}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Regular Point-to-Point Booking */}
              {!showTrainBooking && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pickup Location
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                        placeholder="Enter pickup location"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Destination
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="Enter destination"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Train/Bus Booking Form */}
              {showTrainBooking && (
                <div className="space-y-6 mb-8">
                  {/* Route Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Route
                    </label>
                    <div className="space-y-3">
                      {routes.map((route) => (
                        <button
                          key={route.id}
                          onClick={() => setSelectedRoute(route)}
                          className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
                            selectedRoute?.id === route.id
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-medium text-gray-900">{route.name}</h4>
                              <p className="text-sm text-gray-600 mt-1">
                                {route.origin_station_name} → {route.destination_station_name}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                Duration: {Math.floor(route.estimated_duration_minutes / 60)}h {route.estimated_duration_minutes % 60}m
                              </p>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-semibold text-green-600">
                                UGX {route.base_fare_ugx.toLocaleString()}
                              </div>
                              <div className="text-xs text-gray-500">Fixed Rate</div>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date and Time Selection */}
                  {selectedRoute && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Departure Date
                        </label>
                        <input
                          type="date"
                          value={departureDate}
                          onChange={(e) => setDepartureDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Departure Time
                        </label>
                        <select
                          value={departureTime}
                          onChange={(e) => setDepartureTime(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select time</option>
                          <option value="06:00">06:00 AM</option>
                          <option value="09:00">09:00 AM</option>
                          <option value="12:00">12:00 PM</option>
                          <option value="15:00">03:00 PM</option>
                          <option value="18:00">06:00 PM</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Service Class for Trains */}
                  {selectedMode === 'train' && selectedRoute && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Service Class
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => setServiceClass('standard')}
                          className={`p-4 border-2 rounded-lg transition-all ${
                            serviceClass === 'standard'
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <h4 className="font-medium text-gray-900">Standard</h4>
                          <p className="text-sm text-gray-600">Regular seating</p>
                          <p className="text-sm text-green-600 font-medium">
                            UGX {selectedRoute.base_fare_ugx.toLocaleString()}
                          </p>
                        </button>
                        <button
                          onClick={() => setServiceClass('first')}
                          className={`p-4 border-2 rounded-lg transition-all ${
                            serviceClass === 'first'
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <h4 className="font-medium text-gray-900">First Class</h4>
                          <p className="text-sm text-gray-600">Premium comfort</p>
                          <p className="text-sm text-green-600 font-medium">
                            UGX {Math.round(selectedRoute.base_fare_ugx * 1.5).toLocaleString()}
                          </p>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Family Members Selection */}
              {familyMembers.length > 0 && (
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Traveling With Family
                  </label>
                  <div className="space-y-2">
                    {familyMembers.map((member) => (
                      <label key={member.id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                        <input
                          type="checkbox"
                          checked={selectedPassengers.includes(member.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedPassengers([...selectedPassengers, member.id]);
                            } else {
                              setSelectedPassengers(selectedPassengers.filter(id => id !== member.id));
                            }
                          }}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <User className="w-5 h-5 text-gray-400" />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">{member.name}</div>
                          <div className="text-sm text-gray-600">
                            {member.age_group} • {member.special_needs.join(', ')}
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Add-on Services */}
              {availableAddons.length > 0 && (
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Add-on Services
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {availableAddons.map((addon) => (
                      <label key={addon.id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                        <input
                          type="checkbox"
                          checked={selectedAddons.includes(addon.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedAddons([...selectedAddons, addon.id]);
                            } else {
                              setSelectedAddons(selectedAddons.filter(id => id !== addon.id));
                            }
                          }}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-lg">{addon.icon}</span>
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">{addon.name}</div>
                          <div className="text-sm text-gray-600">+UGX {addon.price_ugx.toLocaleString()}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Fixed Fare Display */}
              {((pickup && destination) || selectedRoute) && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Shield className="w-5 h-5 text-green-600" />
                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                          Fixed Rate ✅
                        </span>
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900">
                        UGX {calculateFare().toLocaleString()}
                      </h4>
                      <p className="text-sm text-gray-600">
                        Your fare is fixed. No extra charges.
                      </p>
                      {selectedAddons.length > 0 && (
                        <div className="mt-2 text-sm text-gray-600">
                          Includes: {selectedAddons.map(id => fareAddons.find(a => a.id === id)?.name).join(', ')}
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl mb-2">
                        {transportModes.find((m) => m.id === selectedMode)?.icon}
                      </div>
                      <div className="text-sm font-medium text-gray-700">
                        {transportModes.find((m) => m.id === selectedMode)?.name}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Book Button */}
              <button
                onClick={handleBookTrip}
                disabled={showTrainBooking ? !selectedRoute || !departureDate || !departureTime : !pickup || !destination}
                className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Book Now - UGX {calculateFare().toLocaleString()}
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* SOS Button */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-red-900 mb-3">Emergency</h3>
              <button
                onClick={triggerSOS}
                className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
              >
                <AlertTriangle className="w-5 h-5" />
                <span>SOS Alert</span>
              </button>
              <p className="text-sm text-red-700 mt-2">
                Press to send emergency alert to authorities and emergency contacts
              </p>
            </div>

            {/* Fixed Rate Benefits */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-green-900 mb-4">Fixed Rate Benefits</h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-900">No Surprises</h4>
                    <p className="text-sm text-green-700">Price agreed upfront</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-900">Instant Quotes</h4>
                    <p className="text-sm text-green-700">See exact fare immediately</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Heart className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-900">Fair to All</h4>
                    <p className="text-sm text-green-700">Drivers know their earnings</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Voice Features */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-4">Accessibility</h3>
              
              <div className="space-y-3">
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={voiceEnabled}
                    onChange={(e) => setVoiceEnabled(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <Volume2 className="w-5 h-5 text-blue-600" />
                  <span className="text-blue-900">Voice Assistance</span>
                </label>
                
                <p className="text-sm text-blue-700">
                  Enable voice narration for booking confirmations and trip updates
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              
              <div className="space-y-3">
                <a 
                  href="/rider/history"
                  className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors block text-center"
                >
                  View Trip History
                </a>
                <a 
                  href="/rider/family"
                  className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors block text-center"
                >
                  Manage Family
                </a>
                <a 
                  href="/rider/payment"
                  className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors block text-center"
                >
                  Payment Methods
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}