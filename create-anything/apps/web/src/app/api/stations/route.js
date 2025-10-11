import sql from '@/app/api/utils/sql';

// Get all stations
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const transport_mode = searchParams.get('transport_mode');
    const search = searchParams.get('search');

    let query = 'SELECT * FROM stations WHERE 1=1';
    const params = [];
    let paramIndex = 1;

    if (transport_mode) {
      query += ` AND $${paramIndex} = ANY(transport_modes)`;
      params.push(transport_mode);
      paramIndex++;
    }

    if (search) {
      query += ` AND (LOWER(name) LIKE LOWER($${paramIndex}) OR LOWER(code) LIKE LOWER($${paramIndex}))`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    query += ' ORDER BY name ASC';

    const stations = await sql(query, params);
    return Response.json(stations);
  } catch (error) {
    console.error('Error fetching stations:', error);
    return Response.json(
      { error: 'Failed to fetch stations' },
      { status: 500 }
    );
  }
}

// Create new station (admin only)
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, code, location_lat, location_lng, transport_modes } = body;

    if (!name || !code || !transport_modes) {
      return Response.json(
        { error: 'Name, code, and transport modes are required' },
        { status: 400 }
      );
    }

    const result = await sql`
      INSERT INTO stations (name, code, location_lat, location_lng, transport_modes)
      VALUES (${name}, ${code}, ${location_lat}, ${location_lng}, ${transport_modes})
      RETURNING *
    `;

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error('Error creating station:', error);
    return Response.json(
      { error: 'Failed to create station' },
      { status: 500 }
    );
  }
}