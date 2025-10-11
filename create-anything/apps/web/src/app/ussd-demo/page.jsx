import { useState } from 'react';
import { Smartphone, ArrowLeft, Send } from 'lucide-react';

export default function USSDDemoPage() {
  const [currentSession, setCurrentSession] = useState(null);
  const [sessionHistory, setSessionHistory] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Initialize USSD session
  const startSession = async () => {
    setIsLoading(true);
    
    // Simulate USSD initiation
    setTimeout(() => {
      const initialResponse = `CON SAFE MOVE MENU
1. Register
2. Book Ride  
3. SOS
4. My Profile
5. Help`;
      
      setCurrentSession({
        phone_number: '+256701234567',
        session_id: 'ussd_' + Date.now(),
        text: '',
        current_step: 'main_menu'
      });
      
      setSessionHistory([{
        type: 'response',
        content: initialResponse,
        timestamp: new Date()
      }]);
      
      setIsLoading(false);
    }, 1000);
  };

  // Send user input to USSD
  const sendInput = async () => {
    if (!userInput.trim() || !currentSession) return;
    
    setIsLoading(true);
    
    // Add user input to history
    setSessionHistory(prev => [...prev, {
      type: 'input',
      content: userInput,
      timestamp: new Date()
    }]);
    
    // Simulate USSD processing
    setTimeout(async () => {
      const response = await processUSSDInput(userInput);
      
      setSessionHistory(prev => [...prev, {
        type: 'response',
        content: response,
        timestamp: new Date()
      }]);
      
      if (response.startsWith('END')) {
        setCurrentSession(null);
      }
      
      setUserInput('');
      setIsLoading(false);
    }, 1500);
  };

  // Simulate USSD backend processing
  const processUSSDInput = async (input) => {
    // This simulates the USSD API processing
    const sessionText = currentSession.text + (currentSession.text ? '*' : '') + input;
    
    if (sessionText === '1') {
      return `CON Enter your full name:`;
    } else if (sessionText.startsWith('1*') && sessionText.split('*').length === 2) {
      return `CON Select your role:
1. Rider
2. Driver
3. Conductor`;
    } else if (sessionText.match(/^1\*.*\*[123]$/)) {
      const name = sessionText.split('*')[1];
      const roleMap = { '1': 'rider', '2': 'driver', '3': 'conductor' };
      const role = roleMap[sessionText.split('*')[2]];
      return `END Registration successful!
Welcome ${name} as ${role}.
Dial *284*20# to book rides.`;
    } else if (sessionText === '2') {
      return `CON Enter pickup location code:
KLA - Kampala Central
EBB - Entebbe Airport
GUL - Gulu Station
NAK - Nakasero
MAK - Makerere`;
    } else if (sessionText.startsWith('2*') && sessionText.split('*').length === 2) {
      return `CON Enter destination code:
KLA - Kampala Central
EBB - Entebbe Airport
GUL - Gulu Station
NAK - Nakasero
MAK - Makerere`;
    } else if (sessionText.startsWith('2*') && sessionText.split('*').length === 3) {
      return `CON Choose transport:
1. Boda (UGX 5,000)
2. Taxi (UGX 15,000)
3. Bus (UGX 8,000)
4. Train (UGX 25,000)`;
    } else if (sessionText.startsWith('2*') && sessionText.split('*').length === 4) {
      const pickup = sessionText.split('*')[1];
      const destination = sessionText.split('*')[2];
      const modeMap = { '1': 'Boda', '2': 'Taxi', '3': 'Bus', '4': 'Train' };
      const fareMap = { '1': '5,000', '2': '15,000', '3': '8,000', '4': '25,000' };
      const mode = modeMap[sessionText.split('*')[3]];
      const fare = fareMap[sessionText.split('*')[3]];
      
      return `CON Confirm booking:
${pickup} → ${destination}
Mode: ${mode}
Fare: UGX ${fare} (Fixed)

1. Confirm
2. Cancel`;
    } else if (sessionText.endsWith('*1')) {
      const bookingId = `SM${Date.now()}`;
      return `END Booking confirmed!
ID: ${bookingId}
Driver will contact you soon.
Track: safemove.ug/track/${bookingId}`;
    } else if (sessionText.endsWith('*2')) {
      return `END Booking cancelled.
Dial *284*20# to try again.`;
    } else if (sessionText === '3') {
      return `CON Send Emergency Alert?
1. YES - Send SOS
2. Cancel`;
    } else if (sessionText === '3*1') {
      return `END EMERGENCY ALERT SENT!
Location: Being tracked
Help is on the way.
Call 999 for immediate police assistance.`;
    } else if (sessionText === '3*2') {
      return `END SOS cancelled.`;
    } else if (sessionText === '4') {
      return `END My Profile feature coming soon. Call +256-XXX-XXXX for assistance.`;
    } else if (sessionText === '5') {
      return `END SafeMove Help:
- Dial *284*20# for booking
- Fixed fares, no hidden costs
- Call +256-XXX-XXXX for support
- SMS updates available`;
    } else {
      return `CON Invalid option. Please try again.
SAFE MOVE MENU
1. Register
2. Book Ride
3. SOS
4. My Profile
5. Help`;
    }
  };

  const resetDemo = () => {
    setCurrentSession(null);
    setSessionHistory([]);
    setUserInput('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <a href="/" className="mr-4 p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-5 h-5" />
            </a>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">USSD Demo - Feature Phone Interface</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-blue-900 mb-3">SafeMove USSD Interface</h2>
          <p className="text-blue-800 mb-4">
            This demo simulates how SafeMove works on feature phones using USSD (Unstructured Supplementary Service Data). 
            Users can dial <strong>*284*20#</strong> to access all SafeMove services without requiring a smartphone or internet connection.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-2">📱 Feature Phone Friendly</h3>
              <p className="text-sm text-blue-700">Works on any phone that supports USSD, including basic feature phones</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-2">🌐 No Internet Required</h3>
              <p className="text-sm text-blue-700">Uses cellular network USSD protocol, no data connection needed</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-2">🚀 Instant Access</h3>
              <p className="text-sm text-blue-700">Real-time interaction with immediate responses</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Phone Simulator */}
          <div className="bg-white rounded-xl shadow-lg border overflow-hidden">
            <div className="bg-gray-800 p-4 text-center">
              <h3 className="text-white font-semibold">Feature Phone Simulator</h3>
              <p className="text-gray-300 text-sm">Nokia-style Interface</p>
            </div>
            
            {/* Phone Screen */}
            <div className="bg-green-900 p-6 min-h-80">
              <div className="bg-green-800 border-2 border-green-700 rounded p-4 h-full font-mono text-green-100 text-sm">
                <div className="flex justify-between mb-2 text-xs">
                  <span>MTN Uganda</span>
                  <span>🔋███</span>
                </div>
                <hr className="border-green-700 mb-3" />
                
                {!currentSession ? (
                  <div className="text-center pt-8">
                    <p className="mb-4">Dial USSD Code to Start:</p>
                    <div className="bg-green-700 px-3 py-2 rounded text-center text-lg">
                      *284*20#
                    </div>
                    <button
                      onClick={startSession}
                      disabled={isLoading}
                      className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 disabled:opacity-50"
                    >
                      {isLoading ? 'Connecting...' : 'Call'}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {sessionHistory.slice(-1).map((item, index) => (
                      <div key={index}>
                        {item.type === 'response' && (
                          <div className="whitespace-pre-line text-green-100">
                            {item.content}
                          </div>
                        )}
                      </div>
                    ))}
                    
                    {currentSession && !sessionHistory[sessionHistory.length - 1]?.content?.startsWith('END') && (
                      <div className="mt-4 pt-4 border-t border-green-700">
                        <div className="flex space-x-2">
                          <input
                            type="text"
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && sendInput()}
                            placeholder="Enter option..."
                            className="flex-1 bg-green-800 border border-green-600 text-green-100 px-2 py-1 rounded text-sm"
                            disabled={isLoading}
                          />
                          <button
                            onClick={sendInput}
                            disabled={isLoading || !userInput.trim()}
                            className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-500 disabled:opacity-50"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                    
                    {isLoading && (
                      <div className="text-center text-yellow-200 mt-2">
                        Processing...
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
            
            {/* Phone Keypad */}
            <div className="bg-gray-100 p-4">
              <div className="grid grid-cols-3 gap-2 text-center">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((key) => (
                  <button
                    key={key}
                    onClick={() => setUserInput(prev => prev + key)}
                    className="bg-gray-200 hover:bg-gray-300 py-2 px-3 rounded font-mono text-sm border"
                    disabled={!currentSession || sessionHistory[sessionHistory.length - 1]?.content?.startsWith('END')}
                  >
                    {key}
                  </button>
                ))}
              </div>
              
              <div className="flex space-x-2 mt-3">
                <button
                  onClick={resetDemo}
                  className="flex-1 bg-red-600 text-white py-2 px-4 rounded text-sm hover:bg-red-700"
                >
                  End Call
                </button>
                <button
                  onClick={() => setUserInput('')}
                  className="flex-1 bg-gray-600 text-white py-2 px-4 rounded text-sm hover:bg-gray-700"
                  disabled={!userInput}
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          {/* Session Log */}
          <div className="bg-white rounded-xl shadow-sm border">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-900">Session Log</h3>
              <p className="text-sm text-gray-600 mt-1">Complete USSD interaction history</p>
            </div>
            
            <div className="p-6 max-h-96 overflow-y-auto">
              {sessionHistory.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <Smartphone className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>Start a USSD session to see the interaction log</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {sessionHistory.map((item, index) => (
                    <div key={index} className={`p-3 rounded-lg ${
                      item.type === 'input' 
                        ? 'bg-blue-50 border border-blue-200 ml-8' 
                        : 'bg-gray-50 border border-gray-200'
                    }`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-xs font-medium ${
                          item.type === 'input' ? 'text-blue-600' : 'text-gray-600'
                        }`}>
                          {item.type === 'input' ? '→ USER INPUT' : '← SYSTEM RESPONSE'}
                        </span>
                        <span className="text-xs text-gray-500">
                          {item.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <div className={`font-mono text-sm whitespace-pre-line ${
                        item.type === 'input' ? 'text-blue-900' : 'text-gray-900'
                      }`}>
                        {item.content}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* USSD Features */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Available USSD Features</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-900 mb-2">1. User Registration</h4>
              <p className="text-sm text-green-700 mb-3">Register as rider, driver, or conductor directly from feature phone</p>
              <code className="text-xs bg-green-100 px-2 py-1 rounded">*284*20# → 1</code>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-2">2. Trip Booking</h4>
              <p className="text-sm text-blue-700 mb-3">Book rides with fixed fares using location codes</p>
              <code className="text-xs bg-blue-100 px-2 py-1 rounded">*284*20# → 2</code>
            </div>
            
            <div className="p-4 bg-red-50 rounded-lg border border-red-200">
              <h4 className="font-semibold text-red-900 mb-2">3. Emergency SOS</h4>
              <p className="text-sm text-red-700 mb-3">Send emergency alerts to authorities and contacts</p>
              <code className="text-xs bg-red-100 px-2 py-1 rounded">*284*20# → 3</code>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <h4 className="font-semibold text-purple-900 mb-2">4. Profile Management</h4>
              <p className="text-sm text-purple-700 mb-3">View and update basic profile information</p>
              <code className="text-xs bg-purple-100 px-2 py-1 rounded">*284*20# → 4</code>
            </div>
            
            <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
              <h4 className="font-semibold text-orange-900 mb-2">5. Help & Support</h4>
              <p className="text-sm text-orange-700 mb-3">Get help, support contacts, and service information</p>
              <code className="text-xs bg-orange-100 px-2 py-1 rounded">*284*20# → 5</code>
            </div>
            
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2">Location Codes</h4>
              <p className="text-sm text-gray-700 mb-3">Simple 3-letter codes for major locations</p>
              <div className="text-xs space-y-1">
                <div><code className="bg-gray-100 px-1 rounded">KLA</code> - Kampala Central</div>
                <div><code className="bg-gray-100 px-1 rounded">EBB</code> - Entebbe Airport</div>
                <div><code className="bg-gray-100 px-1 rounded">GUL</code> - Gulu Station</div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Notes */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-yellow-900 mb-4">Technical Implementation</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="font-semibold text-yellow-900 mb-2">USSD Protocol</h4>
              <ul className="space-y-1 text-yellow-800">
                <li>• CON - Continue session, expect user input</li>
                <li>• END - End session, display final message</li>
                <li>• Session state managed server-side</li>
                <li>• Input validation and error handling</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-yellow-900 mb-2">Integration Benefits</h4>
              <ul className="space-y-1 text-yellow-800">
                <li>• 100% mobile network coverage</li>
                <li>• No smartphone or app required</li>
                <li>• Instant real-time responses</li>
                <li>• Accessible to all phone users</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}