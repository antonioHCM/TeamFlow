// server/src/index.ts
import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app';

const ENV = process.env.NODE_ENV || 'development';
const PORT = Number(process.env.PORT || 4000);

const MONGO_URI = (() => {
  if (ENV === 'test' && process.env.MONGO_URI_TEST) return process.env.MONGO_URI_TEST;
  return process.env.MONGO_URI || '';
})();

if (!MONGO_URI) {
  console.error('❌ No MONGO_URI set. Set MONGO_URI (and optionally MONGO_URI_TEST) in server/.env');
  process.exit(1);
}

// Truncated log for safety (don't print passwords in full)
const visible = MONGO_URI.replace(/\/\/.*:/, '//<user>:' ); // hide actual username slightly
console.log(`NODE_ENV=${ENV}`);
console.log('Using Mongo URI (truncated):', visible.slice(0, 160) + (visible.length > 160 ? '…' : ''));

async function start() {
  try {
    // Options are optional — mongoose 7+ works well with SRV URIs
    await mongoose.connect(MONGO_URI, { dbName: undefined }); // let URI decide DB name
    console.log('✅ Connected to MongoDB Atlas');
    app.listen(PORT, () => console.log(`🚀 Server listening: http://localhost:${PORT}`));
  } catch (err) {
    console.error('❌ Failed to start server', err);
    process.exit(1);
  }
}

start();
