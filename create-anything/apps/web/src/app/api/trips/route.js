import sql from '@/app/api/utils/sql';

// Create new trip booking
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      rider_id,
      transport_mode,
      pickup_location,
      pickup_lat,
      pickup_lng,
      destination_location,
      destination_lat,
      destination_lng,
      route_id,
      departure_station_id,
      arrival_station_id,
      scheduled_departure,
      service_class = 'standard',
      passenger_count = 1,
      special_requirements = [],
      addon_services = [],
      payment_method = 'cash'
    } = body;

    // Validate required fields
    if (!rider_id || !transport_mode || !pickup_location || !destination_location) {
      return Response.json(
        { error: 'Rider ID, transport mode, pickup and destination are required' },
        { status: 400 }
      );
    }

    // Generate unique booking ID
    const bookingId = `SM${Date.now()}${Math.random().toString(36).substr(2, 4).toUpperCase()}`;

    // Calculate fare based on transport mode and route
    let baseFare = 0;
    let addonCharges = 0;
    
    if (route_id) {
      // For trains/buses with fixed routes
      const fareResult = await sql`
        SELECT base_fare_ugx FROM fare_rates 
        WHERE transport_mode = ${transport_mode} AND route_id = ${route_id}
        ORDER BY effective_from DESC LIMIT 1
      `;
      baseFare = fareResult[0]?.base_fare_ugx || 0;
    } else {
      // For point-to-point rides (boda, taxi, car)
      const fareResult = await sql`
        SELECT base_fare_ugx FROM fare_rates 
        WHERE transport_mode = ${transport_mode} 
        AND pickup_zone = ${pickup_location}
        AND destination_zone = ${destination_location}
        ORDER BY effective_from DESC LIMIT 1
      `;
      baseFare = fareResult[0]?.base_fare_ugx || 0;
    }

    // Calculate addon charges
    if (addon_services.length > 0) {
      const addonsResult = await sql`
        SELECT SUM(price_ugx) as total_addons
        FROM fare_addons
        WHERE id = ANY(${addon_services})
      `;
      addonCharges = addonsResult[0]?.total_addons || 0;
    }

    const totalFare = baseFare + addonCharges;
    const platformFee = Math.round(totalFare * 0.15); // 15% platform fee

    // Create trip
    const result = await sql`
      INSERT INTO trips (
        booking_id, rider_id, transport_mode, pickup_location, pickup_lat, pickup_lng,
        destination_location, destination_lat, destination_lng, route_id,
        departure_station_id, arrival_station_id, scheduled_departure, service_class,
        base_fare_ugx, addon_charges_ugx, total_fare_ugx, platform_fee_ugx,
        passenger_count, special_requirements, addon_services, payment_method
      )
      VALUES (
        ${bookingId}, ${rider_id}, ${transport_mode}, ${pickup_location}, ${pickup_lat}, ${pickup_lng},
        ${destination_location}, ${destination_lat}, ${destination_lng}, ${route_id},
        ${departure_station_id}, ${arrival_station_id}, ${scheduled_departure}, ${service_class},
        ${baseFare}, ${addonCharges}, ${totalFare}, ${platformFee},
        ${passenger_count}, ${special_requirements}, ${addon_services}, ${payment_method}
      )
      RETURNING *
    `;

    // Generate QR code for train/bus tickets
    if (['train', 'bus'].includes(transport_mode)) {
      const qrCodeUrl = `${process.env.APP_URL}/api/trips/${result[0].id}/qr`;
      await sql`
        UPDATE trips 
        SET qr_code_url = ${qrCodeUrl}
        WHERE id = ${result[0].id}
      `;
      result[0].qr_code_url = qrCodeUrl;
    }

    return Response.json(result[0], { status: 201 });
  } catch (error) {
    console.error('Error creating trip:', error);
    return Response.json(
      { error: 'Failed to create trip' },
      { status: 500 }
    );
  }
}

// Get trips with filters
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const rider_id = searchParams.get('rider_id');
    const driver_id = searchParams.get('driver_id');
    const conductor_id = searchParams.get('conductor_id');
    const status = searchParams.get('status');
    const transport_mode = searchParams.get('transport_mode');
    const limit = parseInt(searchParams.get('limit')) || 50;
    const offset = parseInt(searchParams.get('offset')) || 0;

    let query = `
      SELECT t.*, 
        r_user.name as rider_name,
        d_user.name as driver_name,
        c_user.name as conductor_name,
        os.name as origin_station_name,
        ds.name as destination_station_name,
        route.name as route_name
      FROM trips t
      LEFT JOIN users r_user ON t.rider_id = r_user.id
      LEFT JOIN users d_user ON t.driver_id = d_user.id  
      LEFT JOIN users c_user ON t.conductor_id = c_user.id
      LEFT JOIN stations os ON t.departure_station_id = os.id
      LEFT JOIN stations ds ON t.arrival_station_id = ds.id
      LEFT JOIN routes route ON t.route_id = route.id
      WHERE 1=1
    `;
    
    const params = [];
    let paramIndex = 1;

    if (rider_id) {
      query += ` AND t.rider_id = $${paramIndex}`;
      params.push(rider_id);
      paramIndex++;
    }

    if (driver_id) {
      query += ` AND t.driver_id = $${paramIndex}`;
      params.push(driver_id);
      paramIndex++;
    }

    if (conductor_id) {
      query += ` AND t.conductor_id = $${paramIndex}`;
      params.push(conductor_id);
      paramIndex++;
    }

    if (status) {
      query += ` AND t.status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    if (transport_mode) {
      query += ` AND t.transport_mode = $${paramIndex}`;
      params.push(transport_mode);
      paramIndex++;
    }

    query += ` ORDER BY t.created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    const trips = await sql(query, params);

    return Response.json(trips);
  } catch (error) {
    console.error('Error fetching trips:', error);
    return Response.json(
      { error: 'Failed to fetch trips' },
      { status: 500 }
    );
  }
}