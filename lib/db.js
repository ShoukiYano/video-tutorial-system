import { Client } from 'pg';

export async function query(text, params) {
  const client = new Client({ connectionString:process.env.DATABASE_URL, ssl:{ rejectUnauthorized: false } });
  await client.connect();
  try {
    const res = await client.query(text, params);
    return res;
  } finally {
    await client.end();
  }
}
