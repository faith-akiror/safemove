import { useState } from 'react';
import { ArrowLeft, MapPin, Clock, Shield, Plus, Minus, Info, CheckCircle } from 'lucide-react';

export default function RiderBookingPage() {
  const [selectedAddOns, setSelectedAddOns] = useState({
    helmet: false,
    childSeat: false,
    assistance: false,
    premium: false
  });

  // Sample booking data (would come from previous page/state)
  const bookingData = {
    mode: 'taxi',
    modeIcon: '🚕',
    modeName: 'Taxi',
    pickup: 'Kampala Central',
    destination: 'Entebbe Airport',
    distance: '42 km',
    estimatedTime: '45 min',
    baseFare: 15000,
    driverName: 'John Mukasa',
    driverRating: 4.8,
    vehicleModel: 'Toyota Corolla',
    plateNumber: 'UBE 123A'
  };

  const addOnOptions = {
    helmet: { name: 'Safety Helmet', price: 1000, available: ['boda'] },
    childSeat: { name: 'Child Safety Seat', price: 2000, available: ['taxi', 'car'] },
    assistance: { name: 'Luggage Assistance', price: 1500, available: ['taxi', 'car', 'bus'] },
    premium: { name: 'Premium Service', price: 3000, available: ['taxi', 'car'] }
  };

  const calculateTotal = () => {
    let total = bookingData.baseFare;
    Object.keys(selectedAddOns).forEach(addon => {
      if (selectedAddOns[addon]) {
        total += addOnOptions[addon].price;
      }
    });
    return total;
  };

  const toggleAddOn = (addon) => {
    setSelectedAddOns(prev => ({
      ...prev,
      [addon]: !prev[addon]
    }));
  };

  const handleConfirmBooking = () => {
    // Handle booking confirmation
    alert('Booking confirmed! Your driver will arrive shortly.');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <button className="mr-4 p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-semibold text-gray-900">Confirm Your Booking</h1>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Booking Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Trip Details Card */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Trip Details</h2>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">{bookingData.modeIcon}</div>
                  <div>
                    <h3 className="font-medium text-gray-900">{bookingData.modeName}</h3>
                    <p className="text-sm text-gray-500">{bookingData.distance} • {bookingData.estimatedTime}</p>
                  </div>
                </div>

                <div className="border-l-2 border-gray-200 pl-4 space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <div>
                      <p className="text-sm text-gray-500">Pickup</p>
                      <p className="font-medium text-gray-900">{bookingData.pickup}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div>
                      <p className="text-sm text-gray-500">Destination</p>
                      <p className="font-medium text-gray-900">{bookingData.destination}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Driver Details Card */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Driver</h2>
              
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-xl font-semibold text-blue-600">
                    {bookingData.driverName.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{bookingData.driverName}</h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-sm ${
                            i < Math.floor(bookingData.driverRating)
                              ? 'text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">{bookingData.driverRating}</span>
                  </div>
                  <p className="text-sm text-gray-500">
                    {bookingData.vehicleModel} • {bookingData.plateNumber}
                  </p>
                </div>
              </div>
            </div>

            {/* Add-ons Card */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Additional Services</h2>
              
              <div className="space-y-3">
                {Object.entries(addOnOptions).map(([key, addon]) => {
                  if (!addon.available.includes(bookingData.mode)) return null;
                  
                  return (
                    <div key={key} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{addon.name}</h4>
                        <p className="text-sm text-gray-500">+UGX {addon.price.toLocaleString()}</p>
                      </div>
                      <button
                        onClick={() => toggleAddOn(key)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selectedAddOns[key]
                            ? 'bg-blue-600 border-blue-600'
                            : 'border-gray-300'
                        }`}
                      >
                        {selectedAddOns[key] && (
                          <CheckCircle className="w-4 h-4 text-white" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Fare Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border p-6 sticky top-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Fare Summary</h2>
              
              {/* Fixed Rate Badge */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-2 mb-2">
                  <Shield className="w-5 h-5 text-green-600" />
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    Fixed Rate ✅
                  </span>
                </div>
                <p className="text-sm text-green-700">
                  Your fare is fixed. No surge pricing or hidden fees.
                </p>
                <div className="flex items-center space-x-1 mt-2">
                  <Info className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-green-600 cursor-pointer hover:underline">
                    What is a fixed fare?
                  </span>
                </div>
              </div>

              {/* Fare Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Fare ({bookingData.modeName})</span>
                  <span className="font-medium">UGX {bookingData.baseFare.toLocaleString()}</span>
                </div>
                
                {Object.entries(selectedAddOns).map(([key, selected]) => {
                  if (!selected || !addOnOptions[key].available.includes(bookingData.mode)) return null;
                  
                  return (
                    <div key={key} className="flex justify-between text-sm">
                      <span className="text-gray-600">{addOnOptions[key].name}</span>
                      <span className="font-medium">+UGX {addOnOptions[key].price.toLocaleString()}</span>
                    </div>
                  );
                })}
                
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span className="text-blue-600">UGX {calculateTotal().toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Estimated Time */}
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium text-blue-900">Estimated Arrival</p>
                    <p className="text-sm text-blue-700">Driver arrives in 5-8 minutes</p>
                  </div>
                </div>
              </div>

              {/* Confirm Button */}
              <button
                onClick={handleConfirmBooking}
                className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors"
              >
                Confirm Booking
              </button>

              {/* Reassurance Message */}
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-600 text-center">
                  🔒 You will not be overcharged. This is your final fare.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}