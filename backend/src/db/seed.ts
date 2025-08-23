import fs from 'fs';
import path from 'path';
import pool from '../db';
import seedColors from './seeds/001_seed_colors';

async function runSeeds() {
  try {
    console.log('Starting database seeding...');
    
    // Run color seeds
    await seedColors();
    
    console.log('All seeds completed successfully!');
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  } finally {
    // Close the pool
    await pool.end();
  }
}

// Run seeds
runSeeds();
