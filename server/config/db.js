const mongoose = require('mongoose');

let dbStatus = {
  connected: false,
  mode: 'memory-fallback',
  error: null,
};

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri || !uri.trim()) {
    dbStatus = {
      connected: false,
      mode: 'memory-fallback',
      error: 'MONGODB_URI is not set in .env. Using local JSON fallback until MongoDB Atlas URI is configured.',
    };
    console.warn('[DB]', dbStatus.error);
    return false;
  }

  try {
    await mongoose.connect(uri.trim(), {
      serverSelectionTimeoutMS: 8000,
    });
    dbStatus = {
      connected: true,
      mode: 'mongodb',
      error: null,
    };
    console.log('[DB] Connected to MongoDB Atlas successfully.');
    return true;
  } catch (err) {
    dbStatus = {
      connected: false,
      mode: 'memory-fallback',
      error: err.message,
    };
    console.error('[DB] MongoDB connection error:', err.message);
    return false;
  }
}

function getDBStatus() {
  return {
    ...dbStatus,
    readyState: mongoose.connection.readyState,
  };
}

module.exports = { connectDB, getDBStatus };
