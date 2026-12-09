require('./server/src/config/env');

const express = require('express');
const cors = require('cors');
const path = require('path');
const taskRoutes = require('./server/src/routes/task.routes');

const app = express();

// Middleware 
app.use(cors());
app.use(express.json());

// Archivos estáticos del frontend
app.use(express.static(path.join(__dirname, 'public')));

// Rutas de la API
app.use('/api/v1/tasks', taskRoutes);

// Middleware global de errores
app.use((err, req, res, next) => {
    if (err.message === 'NOT_FOUND') {
        return res.status(404).json({
            error: 'Tarea no encontrada'
        });
    }
    console.error(err);

    res.status(500).json({
        error: 'Error interno del servidor'
    });
});

// Arranque del servidor local
if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Servidor iniciado en el puerto ${PORT}`);
    });
}
// Exportación de la aplicación para Vercel
module.exports = app;