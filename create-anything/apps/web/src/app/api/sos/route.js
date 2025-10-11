import sql from '@/app/api/utils/sql';

// Create SOS alert
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      user_id,
      trip_id,
      alert_type = 'emergency',
      location_lat,
      location_lng,
      message = 'Emergency assistance needed'
    } = body;

    if (!user_id) {
      return Response.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const result = await sql`
      INSERT INTO sos_alerts (
        user_id, trip_id, alert_type, location_lat, location_lng, message
      )
      VALUES (
        ${user_id}, ${trip_id}, ${alert_type}, ${location_lat}, ${location_lng}, ${message}
      )
      RETURNING *
    `;

    // TODO: Send real-time notification to admin dashboard
    // TODO: Send SMS to emergency contacts
    
    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error('Error creating SOS alert:', error);
    return Response.json(
      { error: 'Failed to create SOS alert' },
      { status: 500 }
    );
  }
}

// Get SOS alerts (admin only)
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || 'active';
    const limit = parseInt(searchParams.get('limit')) || 50;
    const offset = parseInt(searchParams.get('offset')) || 0;

    const alerts = await sql`
      SELECT s.*, 
        u.name as user_name, u.phone_number as user_phone,
        t.booking_id, t.transport_mode, t.pickup_location, t.destination_location,
        r_user.name as responder_name
      FROM sos_alerts s
      LEFT JOIN users u ON s.user_id = u.id
      LEFT JOIN trips t ON s.trip_id = t.id
      LEFT JOIN users r_user ON s.responded_by = r_user.id
      WHERE s.status = ${status}
      ORDER BY s.created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;

    return Response.json(alerts);
  } catch (error) {
    console.error('Error fetching SOS alerts:', error);
    return Response.json(
      { error: 'Failed to fetch SOS alerts' },
      { status: 500 }
    );
  }
}