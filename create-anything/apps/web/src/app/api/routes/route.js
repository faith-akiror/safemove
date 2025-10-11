import sql from '@/app/api/utils/sql';

// Get all routes
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const transport_mode = searchParams.get('transport_mode');
    const origin_station_id = searchParams.get('origin_station_id');
    const destination_station_id = searchParams.get('destination_station_id');

    let query = `
      SELECT r.*, 
        os.name as origin_station_name, os.code as origin_station_code,
        ds.name as destination_station_name, ds.code as destination_station_code,
        fr.base_fare_ugx
      FROM routes r
      LEFT JOIN stations os ON r.origin_station_id = os.id
      LEFT JOIN stations ds ON r.destination_station_id = ds.id
      LEFT JOIN fare_rates fr ON r.id = fr.route_id
      WHERE 1=1
    `;
    
    const params = [];
    let paramIndex = 1;

    if (transport_mode) {
      query += ` AND r.transport_mode = $${paramIndex}`;
      params.push(transport_mode);
      paramIndex++;
    }

    if (origin_station_id) {
      query += ` AND r.origin_station_id = $${paramIndex}`;
      params.push(origin_station_id);
      paramIndex++;
    }

    if (destination_station_id) {
      query += ` AND r.destination_station_id = $${paramIndex}`;
      params.push(destination_station_id);
      paramIndex++;
    }

    query += ' ORDER BY r.name ASC';

    const routes = await sql(query, params);
    return Response.json(routes);
  } catch (error) {
    console.error('Error fetching routes:', error);
    return Response.json(
      { error: 'Failed to fetch routes' },
      { status: 500 }
    );
  }
}

// Create new route (admin only)
export async function POST(request) {
  try {
    const body = await request.json();
    const { 
      name, 
      transport_mode, 
      origin_station_id, 
      destination_station_id, 
      intermediate_stations = [],
      estimated_duration_minutes 
    } = body;

    if (!name || !transport_mode || !origin_station_id || !destination_station_id) {
      return Response.json(
        { error: 'Name, transport mode, origin and destination stations are required' },
        { status: 400 }
      );
    }

    const result = await sql`
      INSERT INTO routes (
        name, transport_mode, origin_station_id, destination_station_id, 
        intermediate_stations, estimated_duration_minutes
      )
      VALUES (
        ${name}, ${transport_mode}, ${origin_station_id}, ${destination_station_id},
        ${intermediate_stations}, ${estimated_duration_minutes}
      )
      RETURNING *
    `;

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error('Error creating route:', error);
    return Response.json(
      { error: 'Failed to create route' },
      { status: 500 }
    );
  }
}