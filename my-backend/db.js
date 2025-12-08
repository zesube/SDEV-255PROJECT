// db/connect.js
const mongoose = require('mongoose');

async function connectDB(uri) {
  mongoose.set('strictQuery', true); // optional, keeps queries predictable
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(' MongoDB connected');
  } catch (err) {
    console.error(' MongoDB connection error:', err.message);
    process.exit(1); // stop the app if DB fails
  }
}

module.exports = connectDB;

