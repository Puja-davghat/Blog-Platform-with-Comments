require('dotenv').config();
const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

async function runSQLFile(client, filePath) {
  const sql = fs.readFileSync(path.join(__dirname, '..', filePath), 'utf8');
  console.log(`Executing ${filePath}...`);
  await client.query(sql);
  console.log(`${filePath} executed successfully.\n`);
}

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error('Error: DATABASE_URL environment variable is not set in .env');
    process.exit(1);
  }

  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false },
  });

  try {
    await client.connect();
    console.log('Connected to PostgreSQL database.');

    const command = process.argv[2];

    if (command === 'schema' || command === 'all') {
      await runSQLFile(client, 'database/schema.sql');
    }
    
    if (command === 'seed' || command === 'all') {
      await runSQLFile(client, 'database/seed.sql');
    }

  } catch (err) {
    console.error('Database setup failed:', err.message);
  } finally {
    await client.end();
  }
}

main();
