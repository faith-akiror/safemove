import sql from '@/app/api/utils/sql';

// Get single user
export async function GET(request, { params }) {
  try {
    const { id } = params;

    const result = await sql`
      SELECT u.*, 
        COALESCE(
          json_agg(
            CASE WHEN fm.id IS NOT NULL 
            THEN json_build_object(
              'id', fm.id,
              'name', fm.name,
              'relationship', fm.relationship,
              'age_group', fm.age_group,
              'special_needs', fm.special_needs,
              'daily_limit_ugx', fm.daily_limit_ugx
            ) END
          ) FILTER (WHERE fm.id IS NOT NULL), '[]'
        ) as family_members
      FROM users u
      LEFT JOIN family_members fm ON u.id = fm.user_id
      WHERE u.id = ${id}
      GROUP BY u.id
    `;

    if (result.length === 0) {
      return Response.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error fetching user:', error);
    return Response.json(
      { error: 'Failed to fetch user' },
      { status: 500 }
    );
  }
}

// Update user
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    
    const updateFields = [];
    const values = [];
    let paramIndex = 1;

    // Build dynamic update query
    const allowedFields = [
      'name', 'email', 'preferred_language', 'voice_enabled', 
      'accessibility_needs', 'emergency_contacts', 'status', 'profile_image_url'
    ];

    allowedFields.forEach(field => {
      if (body[field] !== undefined) {
        updateFields.push(`${field} = $${paramIndex}`);
        values.push(
          field === 'emergency_contacts' ? JSON.stringify(body[field]) : body[field]
        );
        paramIndex++;
      }
    });

    if (updateFields.length === 0) {
      return Response.json(
        { error: 'No valid fields to update' },
        { status: 400 }
      );
    }

    updateFields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `
      UPDATE users 
      SET ${updateFields.join(', ')}
      WHERE id = $${paramIndex}
      RETURNING *
    `;

    const result = await sql(query, values);

    if (result.length === 0) {
      return Response.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error updating user:', error);
    return Response.json(
      { error: 'Failed to update user' },
      { status: 500 }
    );
  }
}

// Delete user
export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    const result = await sql`
      DELETE FROM users 
      WHERE id = ${id}
      RETURNING id
    `;

    if (result.length === 0) {
      return Response.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return Response.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    return Response.json(
      { error: 'Failed to delete user' },
      { status: 500 }
    );
  }
}