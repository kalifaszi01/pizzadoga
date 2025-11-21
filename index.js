import express from 'express';
const app = express();

import cors from 'cors';
app.use(cors());
app.use(express.json());
import futarRoutes from './routes/futarRoutes.js';
import pizzaRoutes from './routes/pizzaRoutes.js';
import rendelesRoutes from './routes/rendelesRoutes.js';
import tetelRoutes from './routes/tetelRoutes.js';
import vevoRoutes from './routes/vevoRoutes.js';

app.use('/api/futar', futarRoutes);
app.use('/api/pizza', pizzaRoutes);
app.use('/api/rendeles', rendelesRoutes);
app.use('/api/tetel', tetelRoutes);
app.use('/api/vevo', vevoRoutes);

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});