const User = require('../models/User');

const initAdmin = async () => {
  try {
    const adminExists = await User.findOne({ role: 'admin' });

    if (!adminExists) {
      console.log('No Admin user found. Creating default admin...');
      
      const defaultAdmin = new User({
        name: 'Master Admin',
        email: 'admin@hostelhub.com',
        password: 'admin123', // Will be hashed by pre-save hook in User model
        role: 'admin'
      });

      await defaultAdmin.save();
      console.log('✅ Default Admin account created successfully.');
      console.log('📧 Email: admin@hostelhub.com');
      console.log('🔑 Password: admin123');
    } else {
      console.log('✅ Admin user already exists. Initialization skipped.');
    }
  } catch (error) {
    console.error('❌ Error initializing admin:', error);
  }
};

module.exports = initAdmin;
