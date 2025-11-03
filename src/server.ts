import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db';
import eventRoutes from './routes/eventRoutes';

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use('/api/events', eventRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Event Manager API Running' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});