import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import wordRoutes from './routes/wordRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api', wordRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({
    message: '🌐 API Traductor Español-Inglés',
    version: '1.0.0',
    endpoints: {
      getAll: 'GET /api/words',
      getById: 'GET /api/words/:id',
      search: 'GET /api/words/search/:term',
      create: 'POST /api/words',
      update: 'PUT /api/words/:id',
      delete: 'DELETE /api/words/:id'
    }
  });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
