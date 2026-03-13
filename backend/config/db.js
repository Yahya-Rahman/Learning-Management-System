const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    console.warn('Continuing without a MongoDB connection. API will return sample data.');
    // Do not exit the process so the API can still run with fallback data
    // eslint-disable-next-line no-undef
    global.MONGODB_CONNECTED = false;
  }
};

module.exports = connectDB;
