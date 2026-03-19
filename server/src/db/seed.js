const bcrypt = require('bcryptjs');
const pool = require('../config/db');
const dotenv = require('dotenv');

dotenv.config();

const seedAdmin = async () => {
  const plainPassword = 'admin123';

  // bcrypt converts plain password into a scrambled hash
  // the 10 is "salt rounds" - higher = more secure but slower
  const hash = await bcrypt.hash(plainPassword, 10);

  await pool.query('DELETE FROM admin');
  await pool.query('INSERT INTO admin (password_hash) VALUES ($1)', [hash]);

  console.log('Admin seeded successfully');
  console.log('Password is: admin123');
  console.log('CHANGE THIS BEFORE GOING LIVE');
  process.exit(0);
};

seedAdmin().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});