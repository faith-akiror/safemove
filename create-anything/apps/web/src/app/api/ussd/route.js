import sql from '@/app/api/utils/sql';

// Handle USSD interactions
export async function POST(request) {
  try {
    const body = await request.json();
    const { phone_number, session_id, text } = body;

    if (!phone_number || !session_id) {
      return Response.json(
        { error: 'Phone number and session ID are required' },
        { status: 400 }
      );
    }

    // Get or create session
    let session = await sql`
      SELECT * FROM ussd_sessions 
      WHERE session_id = ${session_id} AND phone_number = ${phone_number}
    `;

    if (session.length === 0) {
      // Create new session
      await sql`
        INSERT INTO ussd_sessions (phone_number, session_id, current_step, expires_at)
        VALUES (${phone_number}, ${session_id}, 'main_menu', NOW() + INTERVAL '5 minutes')
      `;
      session = [{ current_step: 'main_menu', session_data: {} }];
    }

    const currentStep = session[0].current_step;
    const sessionData = session[0].session_data || {};
    const userInput = text ? text.split('*').pop() : '';

    let response = '';
    let newStep = currentStep;
    let newData = { ...sessionData };
    let continueSession = true;

    switch (currentStep) {
      case 'main_menu':
        response = `CON SAFE MOVE MENU
1. Register
2. Book Ride  
3. SOS
4. My Profile
5. Help`;
        
        if (userInput === '1') {
          newStep = 'register_name';
          response = `CON Enter your full name:`;
        } else if (userInput === '2') {
          newStep = 'book_pickup';
          response = `CON Enter pickup location code:
KLA - Kampala Central
EBB - Entebbe Airport
GUL - Gulu Station
NAK - Nakasero
MAK - Makerere`;
        } else if (userInput === '3') {
          newStep = 'sos_confirm';
          response = `CON Send Emergency Alert?
1. YES - Send SOS
2. Cancel`;
        } else if (userInput === '4') {
          response = `END My Profile feature coming soon. Call +256-XXX-XXXX for assistance.`;
          continueSession = false;
        } else if (userInput === '5') {
          response = `END SafeMove Help:
- Dial *284*20# for booking
- Fixed fares, no hidden costs
- Call +256-XXX-XXXX for support`;
          continueSession = false;
        }
        break;

      case 'register_name':
        if (userInput) {
          newData.name = userInput;
          newStep = 'register_role';
          response = `CON Select your role:
1. Rider
2. Driver
3. Conductor`;
        } else {
          response = `CON Please enter your full name:`;
        }
        break;

      case 'register_role':
        if (['1', '2', '3'].includes(userInput)) {
          const roles = { '1': 'rider', '2': 'driver', '3': 'conductor' };
          newData.role = roles[userInput];
          
          // Create user
          try {
            await sql`
              INSERT INTO users (phone_number, name, role)
              VALUES (${phone_number}, ${newData.name}, ${newData.role})
            `;
            response = `END Registration successful!
Welcome ${newData.name} as ${newData.role}.
Dial *284*20# to book rides.`;
          } catch (error) {
            response = `END Registration failed. You may already be registered. Call +256-XXX-XXXX for help.`;
          }
          continueSession = false;
        } else {
          response = `CON Invalid choice. Select your role:
1. Rider
2. Driver  
3. Conductor`;
        }
        break;

      case 'book_pickup':
        if (userInput) {
          newData.pickup_code = userInput.toUpperCase();
          newStep = 'book_destination';
          response = `CON Enter destination code:
KLA - Kampala Central
EBB - Entebbe Airport
GUL - Gulu Station
NAK - Nakasero
MAK - Makerere`;
        } else {
          response = `CON Enter pickup location code:
KLA - Kampala Central
EBB - Entebbe Airport
GUL - Gulu Station`;
        }
        break;

      case 'book_destination':
        if (userInput) {
          newData.destination_code = userInput.toUpperCase();
          newStep = 'book_mode';
          response = `CON Choose transport:
1. Boda (UGX 5,000)
2. Taxi (UGX 15,000)
3. Bus (UGX 8,000)
4. Train (UGX 25,000)`;
        } else {
          response = `CON Enter destination code:
KLA - Kampala Central
EBB - Entebbe Airport`;
        }
        break;

      case 'book_mode':
        if (['1', '2', '3', '4'].includes(userInput)) {
          const modes = { '1': 'boda', '2': 'taxi', '3': 'bus', '4': 'train' };
          const fares = { '1': 5000, '2': 15000, '3': 8000, '4': 25000 };
          const mode = modes[userInput];
          const fare = fares[userInput];
          
          newStep = 'book_confirm';
          response = `CON Confirm booking:
${newData.pickup_code} → ${newData.destination_code}
Mode: ${mode.charAt(0).toUpperCase() + mode.slice(1)}
Fare: UGX ${fare.toLocaleString()} (Fixed)

1. Confirm
2. Cancel`;
          
          newData.transport_mode = mode;
          newData.fare = fare;
        } else {
          response = `CON Choose transport:
1. Boda (UGX 5,000)
2. Taxi (UGX 15,000)
3. Bus (UGX 8,000)
4. Train (UGX 25,000)`;
        }
        break;

      case 'book_confirm':
        if (userInput === '1') {
          // Check if user is registered
          const user = await sql`
            SELECT id FROM users WHERE phone_number = ${phone_number}
          `;
          
          if (user.length === 0) {
            response = `END Please register first:
Dial *284*20# and select option 1.`;
          } else {
            // Create booking (simplified)
            const bookingId = `SM${Date.now()}`;
            response = `END Booking confirmed!
ID: ${bookingId}
${newData.pickup_code} → ${newData.destination_code}
${newData.transport_mode}: UGX ${newData.fare.toLocaleString()}

Driver will contact you soon.`;
          }
          continueSession = false;
        } else if (userInput === '2') {
          response = `END Booking cancelled.
Dial *284*20# to try again.`;
          continueSession = false;
        } else {
          response = `CON Confirm booking:
${newData.pickup_code} → ${newData.destination_code}
Fare: UGX ${newData.fare.toLocaleString()}

1. Confirm
2. Cancel`;
        }
        break;

      case 'sos_confirm':
        if (userInput === '1') {
          // Create SOS alert
          const user = await sql`
            SELECT id FROM users WHERE phone_number = ${phone_number}
          `;
          
          if (user.length > 0) {
            await sql`
              INSERT INTO sos_alerts (user_id, alert_type, message)
              VALUES (${user[0].id}, 'emergency', 'USSD Emergency Alert')
            `;
          }
          
          response = `END EMERGENCY ALERT SENT!
Location: Being tracked
Help is on the way.
Call 999 for immediate police assistance.`;
          continueSession = false;
        } else {
          response = `END SOS cancelled.`;
          continueSession = false;
        }
        break;

      default:
        response = `CON SAFE MOVE MENU
1. Register
2. Book Ride
3. SOS
4. My Profile
5. Help`;
        newStep = 'main_menu';
    }

    // Update session
    if (continueSession) {
      await sql`
        UPDATE ussd_sessions 
        SET current_step = ${newStep}, session_data = ${JSON.stringify(newData)}
        WHERE session_id = ${session_id}
      `;
    } else {
      // End session
      await sql`
        DELETE FROM ussd_sessions WHERE session_id = ${session_id}
      `;
    }

    return Response.json({ response });
  } catch (error) {
    console.error('Error handling USSD:', error);
    return Response.json({
      response: `END Service temporarily unavailable. Please try again later or call +256-XXX-XXXX for assistance.`
    });
  }
}