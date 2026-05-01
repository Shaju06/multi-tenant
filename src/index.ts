import dotenv from 'dotenv';
import express from 'express';

import roleRoutes from './routes/roleRoutes.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('IAM API running 🚀');
});

// routes
app.use('/roles', roleRoutes);
app.use('/users', userRoutes);

app.use((err: any, req: any, res: any, next: any) => {
  console.error(err);
  res
    .status(500)
    .json({ message: 'Internal Server Error' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
