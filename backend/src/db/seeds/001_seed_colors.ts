import pool from '../../db';
import colors from '../../data/colors';

async function seedColors() {
  try {
    console.log('Starting to seed colors...');
    
    // Check if color groups already exist in the database
    const checkResult = await pool.query('SELECT COUNT(*) FROM color_groups');
    if (parseInt(checkResult.rows[0].count) > 0) {
      console.log('Colors already seeded, skipping...');
      return;
    }
    
    // Create a client from the pool
    const client = await pool.connect();
    
    try {
      // Begin transaction
      await client.query('BEGIN');
      
      // Insert color groups and their shades
      for (const colorGroup of colors) {
        // Insert color group
        const groupResult = await client.query(
          'INSERT INTO color_groups (name) VALUES ($1) RETURNING id',
          [colorGroup.color]
        );
        const colorGroupId = groupResult.rows[0].id;
        
        // Insert shades for this color group
        for (const shade of colorGroup.shades) {
          await client.query(
            'INSERT INTO color_shades (color_group_id, name, hex) VALUES ($1, $2, $3)',
            [colorGroupId, shade.name, shade.hex]
          );
        }
      }
      
      // Commit transaction
      await client.query('COMMIT');
      console.log('Colors seeded successfully!');
    } catch (error) {
      // Rollback transaction on error
      await client.query('ROLLBACK');
      console.error('Error seeding colors:', error);
      throw error;
    } finally {
      // Release client back to the pool
      client.release();
    }
  } catch (error) {
    console.error('Database error:', error);
  }
}

// Execute if this file is run directly
if (require.main === module) {
  seedColors()
    .then(() => {
      console.log('Seed script completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seed script failed:', error);
      process.exit(1);
    });
}

export default seedColors;
