const express = require('express');
const path = require('path');

// Cargar dotenv solo si NO estamos en producción
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

const proyectoRoutes = require('./src/routes/cloudinaryRoute');

const app = express();

// Middleware para parsear JSON y datos de formularios
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos (HTML, CSS, JS) desde public/
app.use(express.static(path.join(__dirname, 'public')));

// Rutas de la API
app.use('/api/proyectos', proyectoRoutes);

// Puerto dinámico para Render o 3000 en local
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
});