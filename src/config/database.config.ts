import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import mariadb from 'mariadb';

function parseUrl(url: string) {
  const parsed = new URL(url);
  return {
    host: parsed.hostname,
    port: parseInt(parsed.port || '3306', 10),
    user: decodeURIComponent(parsed.username),
    password: decodeURIComponent(parsed.password),
    database: parsed.pathname.slice(1),
  };
}

const dbConfig = parseUrl(process.env.DATABASE_URL!);
const adapter = new PrismaMariaDb(dbConfig);
export const prisma = new PrismaClient({ adapter });

const createDatabaseIfNotExists = async () => {
  const conn = await mariadb.createConnection({
    host: dbConfig.host,
    port: dbConfig.port,
    user: dbConfig.user,
    password: dbConfig.password,
    ssl: { rejectUnauthorized: false },
  });

  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\``);
  await conn.end();
  console.log(`Database '${dbConfig.database}' ensured`);
};

export const connectDatabase = async () => {
  await createDatabaseIfNotExists();
  await prisma.$connect();
  console.log('Database connected');
};

export const disconnectDatabase = async () => {
  await prisma.$disconnect();
};
