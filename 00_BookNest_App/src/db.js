// db.js - connect to MongoDB using MONGODB_URI from .env
//   * MongoDB Atlas or a local MongoDB server: MONGODB_URI=mongodb://...
//   * No database at all (e.g. the grader's PC): leave MONGODB_URI empty or write "memory"
//     -> a temporary MongoDB is started inside BookNest (data is lost when BookNest stops).
const mongoose = require('mongoose');

// NoSQL injection such as {"email": {"$ne": null}} is blocked because validators.js
// only accepts plain strings/numbers before any value reaches a query.
mongoose.set('strictQuery', true);

async function startMemoryMongo() {
  const { MongoMemoryServer } = require('mongodb-memory-server');
  console.log('No MONGODB_URI: starting a temporary in-memory MongoDB (the first start downloads it once)...');
  const server = await MongoMemoryServer.create();
  return server.getUri('booknest');
}

async function connectDB(uri) {
  const target = !uri || uri.trim() === '' || uri.trim() === 'memory' ? await startMemoryMongo() : uri;
  await mongoose.connect(target, { serverSelectionTimeoutMS: 10000 });
  console.log(`Connected to MongoDB database "${mongoose.connection.name}"`);
}

module.exports = { connectDB };
