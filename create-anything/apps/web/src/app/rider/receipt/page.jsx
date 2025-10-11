import { useState } from 'react';
import { CheckCircle, Download, Share, Star, MapPin, Clock, Shield, ArrowLeft } from 'lucide-react';

export default function RiderReceiptPage() {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  // Sample trip data (would come from booking completion)
  const tripData = {
    id: 'TXN-2024-001234',
    date: '2024-10-09',
    time: '14:30',
    mode: 'taxi',
    modeIcon: '🚕',
    modeName: 'Taxi',
    pickup: 'Kampala Central',
    destination: 'Entebbe Airport',
    distance: '42 km',
    duration: '45 min',
    driverName: 'John Mukasa',
    driverRating: 4.8,
    vehicleModel: 'Toyota Corolla',
    plateNumber: 'UBE 123A',
    baseFare: 15000,
    addOns: [
      { name: 'Luggage Assistance', price: 1500 }
    ],
    totalFare: 16500,
    paymentMethod: 'Mobile Money',
    status: 'Completed'
  };

  const handleRatingSubmit = () => {
    if (rating > 0) {
      alert(`Thank you for rating ${rating} stars!`);
    }
  };

  const handleDownloadReceipt = () => {
    // Handle receipt download
    alert('Receipt downloaded!');
  };

  const handleShareReceipt = () => {
    // Handle receipt sharing
    alert('Receipt shared!');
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
            <h1 className="text-xl font-semibold text-gray-900">Trip Receipt</h1>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Receipt */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
              {/* Success Header */}
              <div className="bg-green-50 border-b border-green-200 p-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-green-900">Trip Completed!</h2>
                    <p className="text-sm text-green-700">You paid a fixed fare with no surprises</p>
                  </div>
                </div>
              </div>

              {/* Trip Details */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Trip Details</h3>
                    <p className="text-sm text-gray-500">Transaction ID: {tripData.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">{tripData.date}</p>
                    <p className="text-sm text-gray-500">{tripData.time}</p>
                  </div>
                </div>

                {/* Route Information */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="text-3xl">{tripData.modeIcon}</div>
                    <div>
                      <h4 className="font-medium text-gray-900">{tripData.modeName}</h4>
                      <p className="text-sm text-gray-500">{tripData.distance} • {tripData.duration}</p>
                    </div>
                  </div>

                  <div className="border-l-2 border-gray-300 pl-4 space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div>
                        <p className="text-sm text-gray-500">Pickup</p>
                        <p className="font-medium text-gray-900">{tripData.pickup}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div>
                        <p className="text-sm text-gray-500">Destination</p>
                        <p className="font-medium text-gray-900">{tripData.destination}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Driver Information */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Your Driver</h4>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-lg font-semibold text-blue-600">
                        {tripData.driverName.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h5 className="font-medium text-gray-900">{tripData.driverName}</h5>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <span
                              key={i}
                              className={`text-sm ${
                                i < Math.floor(tripData.driverRating)
                                  ? 'text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">{tripData.driverRating}</span>
                      </div>
                      <p className="text-sm text-gray-500">
                        {tripData.vehicleModel} • {tripData.plateNumber}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Fixed Rate Fare Breakdown */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <Shield className="w-5 h-5 text-green-600" />
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      Fixed Rate ✅
                    </span>
                    <span className="text-sm text-green-700 font-medium">No Hidden Fees</span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-green-700">Base Fare ({tripData.modeName})</span>
                      <span className="font-medium text-green-900">UGX {tripData.baseFare.toLocaleString()}</span>
                    </div>
                    
                    {tripData.addOns.map((addon, index) => (
                      <div key={index} className="flex justify-between">
                        <span className="text-green-700">{addon.name}</span>
                        <span className="font-medium text-green-900">+UGX {addon.price.toLocaleString()}</span>
                      </div>
                    ))}
                    
                    <div className="border-t border-green-200 pt-3">
                      <div className="flex justify-between text-lg font-semibold">
                        <span className="text-green-800">Total Paid</span>
                        <span className="text-green-800">UGX {tripData.totalFare.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-green-100 rounded-lg">
                    <p className="text-xs text-green-800 text-center">
                      ✅ You paid exactly what was quoted. No surge pricing or extra charges applied.
                    </p>
                  </div>
                </div>

                {/* Payment Information */}
                <div className="border-t pt-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-medium text-gray-900">Payment Method</h4>
                      <p className="text-sm text-gray-500">{tripData.paymentMethod}</p>
                    </div>
                    <div className="text-right">
                      <h4 className="font-medium text-gray-900">Status</h4>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {tripData.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Rate Your Trip */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Rate Your Trip</h3>
              
              <div className="text-center mb-4">
                <div className="flex justify-center space-x-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      className={`text-2xl ${
                        star <= rating ? 'text-yellow-400' : 'text-gray-300'
                      } hover:text-yellow-400 transition-colors`}
                    >
                      ★
                    </button>
                  ))}
                </div>
                <p className="text-sm text-gray-600">
                  {rating === 0 && 'How was your trip?'}
                  {rating === 1 && 'Poor'}
                  {rating === 2 && 'Fair'}
                  {rating === 3 && 'Good'}
                  {rating === 4 && 'Very Good'}
                  {rating === 5 && 'Excellent'}
                </p>
              </div>

              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Share your feedback (optional)"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                rows={3}
              />

              <button
                onClick={handleRatingSubmit}
                disabled={rating === 0}
                className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Submit Rating
              </button>
            </div>

            {/* Receipt Actions */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Receipt Actions</h3>
              
              <div className="space-y-3">
                <button
                  onClick={handleDownloadReceipt}
                  className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </button>
                <button
                  onClick={handleShareReceipt}
                  className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center"
                >
                  <Share className="w-4 h-4 mr-2" />
                  Share Receipt
                </button>
              </div>
            </div>

            {/* Fixed Rate Benefits Reminder */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-green-900 mb-4">Why Fixed Rates?</h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-900">Transparent Pricing</h4>
                    <p className="text-sm text-green-700">No surge pricing or hidden fees</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-900">Predictable Costs</h4>
                    <p className="text-sm text-green-700">Know exactly what you'll pay</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-900">Fair for Everyone</h4>
                    <p className="text-sm text-green-700">Same price, every time</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Book Another Trip */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Need Another Ride?</h3>
              
              <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Book New Trip
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}