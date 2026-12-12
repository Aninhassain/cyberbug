import pg from 'pg';
import { MongoClient } from 'mongodb';

const { Pool } = pg;

let pgPool = null;
let mongoClient = null;

export const connectPostgreSQL = async () => {
  try {
    pgPool = new Pool({
      host: process.env.PGHOST || 'localhost',
      port: process.env.PGPORT || 5432,
      database: process.env.PGDATABASE || 'bugbounty_arena',
      user: process.env.PGUSER || 'postgres',
      password: process.env.PGPASSWORD || 'postgres',
    });

    await pgPool.connect();
    console.log('✓ PostgreSQL connected successfully');
    return pgPool;
  } catch (error) {
    console.error('✗ PostgreSQL connection failed:', error.message);
    throw error;
  }
};

export const connectMongoDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/bugbounty_arena';
    mongoClient = new MongoClient(mongoUri);
    
    await mongoClient.connect();
    console.log('✓ MongoDB connected successfully');
    return mongoClient;
  } catch (error) {
    console.error('✗ MongoDB connection failed:', error.message);
    throw error;
  }
};

export const getPGPool = () => pgPool;
export const getMongoClient = () => mongoClient;

export const closeConnections = async () => {
  if (pgPool) {
    await pgPool.end();
    console.log('PostgreSQL connection closed');
  }
  if (mongoClient) {
    await mongoClient.close();
    console.log('MongoDB connection closed');
  }
};
