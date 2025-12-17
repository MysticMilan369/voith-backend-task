import express, { Application } from 'express';
import cors from 'cors';
import { authRoutes } from '@/routes/auth.routes';
import { carRoutes } from '@/routes/car.routes';

const app: Application = express();

app.use(cors({ origin: '*' }));
app.use(express.json());

app.get('/health', (_, res) => res.json({ status: 'ok' }));
app.use('/auth', authRoutes);
app.use('/cars', carRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

export { app };
