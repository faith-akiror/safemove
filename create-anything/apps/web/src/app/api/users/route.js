import sql from '@/app/api/utils/sql';

// Create new user
export async function POST(request) {
  try {
    const body = await request.json();
    const { 
      phone_number, 
      email, 
      name, 
      role, 
      preferred_language = 'en',
      voice_enabled = false,
      accessibility_needs = [],
      emergency_contacts = []
    } = body;

    // Validate required fields
    if (!phone_number || !name || !role) {
      return Response.json(
        { error: 'Phone number, name, and role are required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await sql`
      SELECT id FROM users WHERE phone_number = ${phone_number}
    `;

    if (existingUser.length > 0) {
      return Response.json(
        { error: 'User with this phone number already exists' },
        { status: 409 }
      );
    }

    // Create user
    const result = await sql`
      INSERT INTO users (
        phone_number, email, name, role, preferred_language, 
        voice_enabled, accessibility_needs, emergency_contacts
      )
      VALUES (
        ${phone_number}, ${email}, ${name}, ${role}, ${preferred_language},
        ${voice_enabled}, ${accessibility_needs}, ${JSON.stringify(emergency_contacts)}
      )
      RETURNING *
    `;

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error('Error creating user:', error);
    return Response.json(
      { error: 'Failed to create user' },
      { status: 500 }
    );
  }
}

// Get all users (admin only)
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const role = searchParams.get('role');
    const status = searchParams.get('status');
    const limit = parseInt(searchParams.get('limit')) || 50;
    const offset = parseInt(searchParams.get('offset')) || 0;

    let query = 'SELECT * FROM users WHERE 1=1';
    const params = [];
    let paramIndex = 1;

    if (role) {
      query += ` AND role = $${paramIndex}`;
      params.push(role);
      paramIndex++;
    }

    if (status) {
      query += ` AND status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    query += ` ORDER BY created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    const users = await sql(query, params);

    return Response.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return Response.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}