import fs from 'fs';
import path from 'path';
import pool from '../db';

async function runMigrations() {
  try {
    console.log('Starting database migrations...');
    
    // Create a client from the pool
    const client = await pool.connect();
    
    try {
      // Get all migration files
      const migrationsDir = path.join(__dirname, 'migrations');
      const migrationFiles = fs.readdirSync(migrationsDir)
        .filter(file => file.endsWith('.sql'))
        .sort(); // Sort to ensure migrations run in order
      
      console.log(`Found ${migrationFiles.length} migration files`);
      
      // Run each migration in a transaction
      for (const file of migrationFiles) {
        console.log(`Running migration: ${file}`);
        
        // Read the migration file
        const migration = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
        
        // Begin transaction
        await client.query('BEGIN');
        
        try {
          // Execute the migration
          await client.query(migration);
          
          // Commit transaction
          await client.query('COMMIT');
          console.log(`Migration ${file} completed successfully`);
        } catch (error) {
          // Rollback transaction on error
          await client.query('ROLLBACK');
          console.error(`Error running migration ${file}:`, error);
          throw error;
        }
      }
      
      console.log('All migrations completed successfully!');
    } finally {
      // Release client back to the pool
      client.release();
    }
  } catch (error) {
    console.error('Migration error:', error);
    process.exit(1);
  } finally {
    // Close the pool
    await pool.end();
  }
}

// Run migrations
runMigrations();
