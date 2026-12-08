const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Admin = require('./models/Admin');

dotenv.config();

const seedAdmin = async () => {
  await connectDB();

  const username = process.env.ADMIN_SEED_USERNAME || 'admin';
  const password = process.env.ADMIN_SEED_PASSWORD || 'changeMe123';

  const existing = await Admin.findOne({ username });
  if (existing) {
    console.log(`Admin "${username}" already exists. Skipping.`);
    process.exit(0);
  }

  await Admin.create({ username, password });

  console.log('Admin user created:');
  console.log('Username:', username);
  console.log('Password:', password);
  console.log('(Change this password later — this is only for initial setup.)');

  process.exit(0);
};

seedAdmin().catch((err) => {
  console.error('Seed admin error:', err);
  process.exit(1);
});
