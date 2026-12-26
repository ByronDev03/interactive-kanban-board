
import express from 'express';

const app = express();

// Middlewares globales
app.use(express.json());

// Ruta inicial de comprobación
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend is running successfully',
  });
});

export default app;