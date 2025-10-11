import { useState } from "react";
import {
  MapPin,
  Clock,
  Shield,
  Star,
  Smartphone,
  Users,
  AlertTriangle,
  Volume2,
} from "lucide-react";

export default function HomePage() {
  const [selectedMode, setSelectedMode] = useState("boda");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");

  const transportModes = [
    { id: "boda", name: "Boda", icon: "🛵", description: "Quick & affordable" },
    { id: "taxi", name: "Taxi", icon: "🚕", description: "Comfortable ride" },
    { id: "car", name: "Car", icon: "🚗", description: "Premium service" },
    { id: "bus", name: "Bus", icon: "🚌", description: "Budget friendly" },
    { id: "train", name: "Train", icon: "🚆", description: "Long distance" },
  ];

  const fixedRates = {
    boda: { base: 5000, helmet: 1000 },
    taxi: { base: 12000, premium: 2000 },
    car: { base: 18000, premium: 3000 },
    bus: { base: 3000, express: 1000 },
    train: { base: 8000, firstClass: 5000 },
  };

  const calculateFare = () => {
    if (!pickup || !destination) return null;
    const rate = fixedRates[selectedMode];
    return rate ? rate.base : 0;
  };

  const handleBooking = () => {
    if (pickup && destination) {
      window.location.href = "/rider/booking-new";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">SafeMove</h1>
            </div>
            <nav className="flex space-x-6">
              <a
                href="/rider/booking-new"
                className="text-gray-600 hover:text-blue-600 font-medium"
              >
                Rider
              </a>
              <a
                href="/driver/dashboard"
                className="text-gray-600 hover:text-blue-600 font-medium"
              >
                Driver
              </a>
              <a
                href="/admin/dashboard"
                className="text-gray-600 hover:text-blue-600 font-medium"
              >
                Admin
              </a>
              <a
                href="/ussd-demo"
                className="text-gray-600 hover:text-blue-600 font-medium"
              >
                USSD Demo
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Safe. Simple. Inclusive. Multimodal.
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Transparent, fixed rate transport across East Africa. No surge
            pricing, no hidden fees.
          </p>

          {/* Platform Accessibility */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="text-3xl mb-3">💻</div>
              <h3 className="font-semibold text-gray-900 mb-2">Web Platform</h3>
              <p className="text-gray-600 text-sm">
                Full-featured web application with train booking, family
                profiles, and voice assistance
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <Smartphone className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">USSD Support</h3>
              <p className="text-gray-600 text-sm">
                Works on any phone via *284*20# - no smartphone or internet
                required
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <Volume2 className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">
                Voice Accessible
              </h3>
              <p className="text-gray-600 text-sm">
                Voice narration and hands-free booking for accessibility
              </p>
            </div>
          </div>

          {/* Fixed Rate Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <Shield className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">
                Fixed Pricing
              </h3>
              <p className="text-gray-600 text-sm">
                No surge pricing or hidden fees
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <Clock className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">
                Instant Quotes
              </h3>
              <p className="text-gray-600 text-sm">
                See exact fare before booking
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <Star className="w-8 h-8 text-yellow-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">
                Trusted Service
              </h3>
              <p className="text-gray-600 text-sm">
                Reliable drivers and vehicles
              </p>
            </div>
          </div>
        </div>

        {/* Enhanced Demo Links */}
        <div className="max-w-6xl mx-auto mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Explore All SafeMove Features
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <a href="/rider/booking-new" className="group">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 hover:bg-blue-100 transition-colors">
                  <div className="text-3xl mb-3">🧍‍♂️</div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Enhanced Rider Experience
                  </h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Complete booking with train tickets, family profiles, voice
                    assistance, and SOS alerts
                  </p>
                  <span className="text-blue-600 font-medium group-hover:underline">
                    Book Your Journey →
                  </span>
                </div>
              </a>

              <a href="/driver/dashboard" className="group">
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 hover:bg-green-100 transition-colors">
                  <div className="text-3xl mb-3">🚗</div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Driver & Conductor Dashboard
                  </h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Trip requests with upfront earnings, train manifest
                    management, and document verification
                  </p>
                  <span className="text-green-600 font-medium group-hover:underline">
                    View Dashboard →
                  </span>
                </div>
              </a>

              <a href="/admin/dashboard" className="group">
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 hover:bg-purple-100 transition-colors">
                  <div className="text-3xl mb-3">⚙️</div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Real-time Admin Dashboard
                  </h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Live SOS monitoring, driver tracking, verification
                    management, and fixed rate controls
                  </p>
                  <span className="text-purple-600 font-medium group-hover:underline">
                    Admin Panel →
                  </span>
                </div>
              </a>

              <a href="/ussd-demo" className="group">
                <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 hover:bg-orange-100 transition-colors">
                  <div className="text-3xl mb-3">📱</div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    USSD Feature Phone Demo
                  </h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Interactive demo of how SafeMove works on basic phones via
                    *284*20#
                  </p>
                  <span className="text-orange-600 font-medium group-hover:underline">
                    Try USSD Demo →
                  </span>
                </div>
              </a>
            </div>

            <div className="mt-8 text-center">
              <a
                href="/rider/receipt"
                className="inline-flex items-center text-gray-600 hover:text-gray-900 text-sm"
              >
                <span>View sample receipt with fixed rate breakdown</span>
                <span className="ml-1">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Key Features Grid */}
        <div className="max-w-6xl mx-auto mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Comprehensive Transport Platform
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="text-2xl mr-2">🚆</span>
                  Train & Bus Booking
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Station-to-station routes</li>
                  <li>• QR code tickets</li>
                  <li>• Service class selection</li>
                  <li>• Conductor manifest tools</li>
                </ul>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Users className="w-6 h-6 mr-2 text-blue-600" />
                  Family Features
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Child & elderly profiles</li>
                  <li>• Special assistance needs</li>
                  <li>• Daily spending limits</li>
                  <li>• Guardian notifications</li>
                </ul>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <AlertTriangle className="w-6 h-6 mr-2 text-red-600" />
                  Safety & Emergency
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• One-tap SOS alerts</li>
                  <li>• Real-time trip sharing</li>
                  <li>• Admin emergency response</li>
                  <li>• Driver verification system</li>
                </ul>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Volume2 className="w-6 h-6 mr-2 text-green-600" />
                  Accessibility
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Voice narration support</li>
                  <li>• USSD for feature phones</li>
                  <li>• Large touch targets</li>
                  <li>• Multilingual interface</li>
                </ul>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="text-2xl mr-2">💰</span>
                  Fixed Rate Model
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Upfront transparent pricing</li>
                  <li>• No surge or hidden fees</li>
                  <li>• Add-on service pricing</li>
                  <li>• Fair driver earnings</li>
                </ul>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="text-2xl mr-2">📊</span>
                  Admin & Analytics
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Real-time monitoring</li>
                  <li>• Live driver tracking</li>
                  <li>• Document verification</li>
                  <li>• Revenue analytics</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Booking Interface */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Quick Booking Demo
            </h3>

            {/* Transport Mode Selection */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Choose Transport Mode
              </label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {transportModes.map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setSelectedMode(mode.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedMode === mode.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="text-2xl mb-2">{mode.icon}</div>
                    <div className="font-medium text-gray-900">{mode.name}</div>
                    <div className="text-xs text-gray-500">
                      {mode.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Location Inputs */}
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

            {/* Fixed Fare Display */}
            {pickup && destination && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                        Fixed Rate ✅
                      </span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900">
                      UGX {calculateFare()?.toLocaleString()}
                    </h4>
                    <p className="text-sm text-gray-600">
                      Your fare is fixed. No extra charges.
                    </p>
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
              onClick={handleBooking}
              disabled={!pickup || !destination}
              className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Experience Full Booking - UGX{" "}
              {calculateFare()?.toLocaleString() || "0"}
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Safe & Secure</h3>
            <p className="text-gray-600 text-sm">
              All drivers are verified and vehicles inspected
            </p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">On Time</h3>
            <p className="text-gray-600 text-sm">
              Reliable pickup and arrival times
            </p>
          </div>
          <div className="text-center">
            <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-yellow-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Rated Drivers</h3>
            <p className="text-gray-600 text-sm">
              Top-rated professional drivers
            </p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Wide Coverage</h3>
            <p className="text-gray-600 text-sm">
              Available across all major routes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
