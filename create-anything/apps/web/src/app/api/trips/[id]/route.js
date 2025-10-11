import sql from '@/app/api/utils/sql';

// Get single trip
export async function GET(request, { params }) {
  try {
    const { id } = params;

    const result = await sql`
      SELECT t.*, 
        r_user.name as rider_name, r_user.phone_number as rider_phone,
        d_user.name as driver_name, d_user.phone_number as driver_phone,
        c_user.name as conductor_name,
        os.name as origin_station_name, os.code as origin_station_code,
        ds.name as destination_station_name, ds.code as destination_station_code,
        route.name as route_name,
        route.estimated_duration_minutes,
        COALESCE(
          json_agg(
            CASE WHEN fa.id IS NOT NULL 
            THEN json_build_object(
              'id', fa.id,
              'name', fa.name,
              'price_ugx', fa.price_ugx,
              'icon', fa.icon
            ) END
          ) FILTER (WHERE fa.id IS NOT NULL), '[]'
        ) as addons
      FROM trips t
      LEFT JOIN users r_user ON t.rider_id = r_user.id
      LEFT JOIN users d_user ON t.driver_id = d_user.id  
      LEFT JOIN users c_user ON t.conductor_id = c_user.id
      LEFT JOIN stations os ON t.departure_station_id = os.id
      LEFT JOIN stations ds ON t.arrival_station_id = ds.id
      LEFT JOIN routes route ON t.route_id = route.id
      LEFT JOIN fare_addons fa ON fa.id = ANY(t.addon_services)
      WHERE t.id = ${id}
      GROUP BY t.id, r_user.name, r_user.phone_number, d_user.name, d_user.phone_number, 
               c_user.name, os.name, os.code, ds.name, ds.code, route.name, route.estimated_duration_minutes
    `;

    if (result.length === 0) {
      return Response.json(
        { error: 'Trip not found' },
        { status: 404 }
      );
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error fetching trip:', error);
    return Response.json(
      { error: 'Failed to fetch trip' },
      { status: 500 }
    );
  }
}

// Update trip status and details
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    
    const updateFields = [];
    const values = [];
    let paramIndex = 1;

    // Build dynamic update query
    const allowedFields = [
      'driver_id', 'conductor_id', 'status', 'seat_number', 
      'payment_status', 'special_requirements'
    ];

    allowedFields.forEach(field => {
      if (body[field] !== undefined) {
        updateFields.push(`${field} = $${paramIndex}`);
        values.push(body[field]);
        paramIndex++;
      }
    });

    // Handle status-specific timestamp updates
    if (body.status) {
      if (body.status === 'accepted' && !updateFields.some(f => f.includes('accepted_at'))) {
        updateFields.push(`accepted_at = CURRENT_TIMESTAMP`);
      } else if (body.status === 'in_progress' && !updateFields.some(f => f.includes('started_at'))) {
        updateFields.push(`started_at = CURRENT_TIMESTAMP`);
      } else if (body.status === 'completed' && !updateFields.some(f => f.includes('completed_at'))) {
        updateFields.push(`completed_at = CURRENT_TIMESTAMP`);
      }
    }

    if (updateFields.length === 0) {
      return Response.json(
        { error: 'No valid fields to update' },
        { status: 400 }
      );
    }

    values.push(id);

    const query = `
      UPDATE trips 
      SET ${updateFields.join(', ')}
      WHERE id = $${paramIndex}
      RETURNING *
    `;

    const result = await sql(query, values);

    if (result.length === 0) {
      return Response.json(
        { error: 'Trip not found' },
        { status: 404 }
      );
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error updating trip:', error);
    return Response.json(
      { error: 'Failed to update trip' },
      { status: 500 }
    );
  }
}

// Cancel trip
export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    const result = await sql`
      UPDATE trips 
      SET status = 'cancelled'
      WHERE id = ${id} AND status IN ('pending', 'accepted')
      RETURNING *
    `;

    if (result.length === 0) {
      return Response.json(
        { error: 'Trip not found or cannot be cancelled' },
        { status: 404 }
      );
    }

    return Response.json({ message: 'Trip cancelled successfully' });
  } catch (error) {
    console.error('Error cancelling trip:', error);
    return Response.json(
      { error: 'Failed to cancel trip' },
      { status: 500 }
    );
  }
}