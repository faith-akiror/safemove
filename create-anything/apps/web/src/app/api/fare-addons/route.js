import sql from '@/app/api/utils/sql';

// Get all fare addons
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const transport_mode = searchParams.get('transport_mode');

    let query = 'SELECT * FROM fare_addons WHERE 1=1';
    const params = [];
    let paramIndex = 1;

    if (transport_mode) {
      query += ` AND $${paramIndex} = ANY(transport_modes)`;
      params.push(transport_mode);
      paramIndex++;
    }

    query += ' ORDER BY name ASC';

    const addons = await sql(query, params);
    return Response.json(addons);
  } catch (error) {
    console.error('Error fetching fare addons:', error);
    return Response.json(
      { error: 'Failed to fetch fare addons' },
      { status: 500 }
    );
  }
}

// Create new fare addon (admin only)
export async function POST(request) {
  try {
    const body = await request.json();
    const { 
      name, 
      description, 
      price_ugx, 
      transport_modes, 
      icon, 
      required_for = [] 
    } = body;

    if (!name || !price_ugx || !transport_modes) {
      return Response.json(
        { error: 'Name, price, and transport modes are required' },
        { status: 400 }
      );
    }

    const result = await sql`
      INSERT INTO fare_addons (name, description, price_ugx, transport_modes, icon, required_for)
      VALUES (${name}, ${description}, ${price_ugx}, ${transport_modes}, ${icon}, ${required_for})
      RETURNING *
    `;

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error('Error creating fare addon:', error);
    return Response.json(
      { error: 'Failed to create fare addon' },
      { status: 500 }
    );
  }
}