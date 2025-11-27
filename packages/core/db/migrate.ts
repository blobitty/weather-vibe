import postgres from 'postgres';
import * as fs from 'fs';
import * as path from 'path';

const connectionString = process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/weather_vibe';
const client = postgres(connectionString);

async function runMigration() {
  try {
    const sqlPath = path.join(__dirname, 'migrations', 'create_saved_weather_dates.sql');
    const sql = fs.readFileSync(sqlPath, 'utf-8');
    
    await client.unsafe(sql);
    console.log('✅ Migration completed successfully!');
  } catch (error) {
    console.error('❌ Migration failed:', error);
    throw error;
  } finally {
    await client.end();
  }
}

runMigration();

