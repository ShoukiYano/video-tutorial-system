// 初期管理者ユーザを安全に投入

const { Client } = require('pg');
const bcrypt = require('bcrypt');

(async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();

  const username = 'admin';
  const email = 'admin@example.com';
  const plain = 'admin123';

  const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);
  const hash = await bcrypt.hash(plain, saltRounds);

  await client_query(
    `INSERT INTO users (username, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin)
     ON CONFLICT (email) DO NOTHING;`,
    [username, email, hash]
  );

  console.log('admin user seeded:', email);
  await client.end();
})();
