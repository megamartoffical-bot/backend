const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

// Define User Schema inline for migration
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, lowercase: true },
  password: String,
  role: { type: String, default: 'customer' },
  image: String,
  gender: { type: String, default: 'male' },
  contactNo: String,
  bio: String,
  status: { type: String, default: 'active' },
  walletPoint: { type: Number, default: 100 },
  socials: [String],
  cardInfo: Object,
  auths: [Object],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const User = mongoose.model('user', userSchema);

async function migrateAdminUser() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(process.env.DATABASE_URL);
    console.log('✅ Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({
      email: 'admin@gmail.com',
    });

    if (existingAdmin) {
      console.log('⚠️  Admin user already exists!');
      console.log(`   Email: ${existingAdmin.email}`);
      console.log(`   Role: ${existingAdmin.role}`);
      console.log(`   Created: ${existingAdmin.createdAt}`);
      await mongoose.connection.close();
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash('adminadmin', 12);

    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@gmail.com',
      password: hashedPassword,
      role: 'admin',
      image: '',
      gender: 'male',
      contactNo: '+8801700000000',
      bio: 'System Administrator',
      status: 'active',
      walletPoint: 0,
      socials: [],
      cardInfo: null,
      auths: [],
    });

    await adminUser.save();
    console.log('✅ Admin user created successfully!');
    console.log('\n📧 Admin Credentials:');
    console.log('   Email: admin@gmail.com');
    console.log('   Password: adminadmin');
    console.log(`   Role: admin`);
    console.log(`   Status: active`);
    console.log(`   Created at: ${adminUser.createdAt}`);

    await mongoose.connection.close();
    console.log('\n✅ Migration completed successfully!');
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    process.exit(1);
  }
}

migrateAdminUser();
