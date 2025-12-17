import 'dotenv/config';
import { app } from './app';
import { config } from '@/config';
import { connectDatabase, disconnectDatabase } from '@/config/database.config';
import { seedDatabase } from './seed';

async function startServer() {
  await connectDatabase();
  await seedDatabase();

  const server = app.listen(config.server.port, () => {
    console.log(`Server running on port ${config.server.port}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer();
