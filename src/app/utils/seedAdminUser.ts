import { UserModel } from '../modules/user/user.model';
import { SuperAdmin } from '../modules/super-admin/superAdmin.model';
import { Dashboard } from '../modules/dashboard/dashboard.model';

export const seedAdminUser = async () => {
  try {
    // Check if admin user already exists
    const existingAdmin = await UserModel.findOne({
      email: 'admin@gmail.com',
      role: 'admin',
    });

    if (existingAdmin) {
      console.log('⚠️ Admin user already exists, skipping seed.');
      return;
    }

    // Create admin user
    const adminUser = await UserModel.create({
      name: 'Admin User',
      email: 'admin@gmail.com',
      password: 'adminadmin', // Will be hashed by pre-save middleware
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

    console.log('✅ Admin user created successfully!');
    console.log(`   Email: admin@gmail.com`);
    console.log(`   Password: adminadmin`);
    console.log(`   Role: admin`);

    // Optional: Create a SuperAdmin entry linked to this user
    // This depends on your dashboard and shop structure
    // Uncomment if you need SuperAdmin records
    /*
    try {
      // Create or get dashboard for super admin
      const dashboard = await Dashboard.create({
        // Add dashboard fields as needed
      });

      const superAdmin = await SuperAdmin.create({
        userId: adminUser._id,
        dashboard: dashboard._id,
        shops: [],
        myShops: [],
        products: [],
        inventory: [],
        brands: [],
        termsAndCondition: [],
      });

      console.log('✅ SuperAdmin profile created!');
    } catch (error) {
      console.log('⚠️ SuperAdmin creation skipped (optional)');
    }
    */
  } catch (error: any) {
    if (error.code === 11000) {
      // Duplicate key error
      console.log('⚠️ Admin user already exists in database.');
    } else {
      console.error('❌ Error seeding admin user:', error.message);
    }
  }
};
