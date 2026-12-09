const taskService = require('../services/task.service');

function obtenerTodas(req, res) {
    const tareas = taskService.obtenerTodas();

    res.status(200).json(tareas);
}

function crearTarea(req, res) {
    const {
        titulo,
        descripcion = '',
        prioridad = 'medium'
    } = req.body || {};

    if (typeof titulo !== 'string' || titulo.trim() === '') {
        return res.status(400).json({
            error: 'El título es obligatorio'
        });
    }

    if (typeof descripcion !== 'string') {
        return res.status(400).json({
            error: 'Descripción no válida'
        });
    }

    if (!['high', 'medium', 'low'].includes(prioridad)) {
        return res.status(400).json({
            error: 'Prioridad no válida'
        });
    }

    const nuevaTarea = taskService.crearTarea({
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        prioridad
    });

    res.status(201).json(nuevaTarea);
}
function eliminarTarea(req, res) {
    const { id } = req.params;

    taskService.eliminarTarea(id);

    res.status(204).send();
}
function actualizarTarea(req, res) {
    const { id } = req.params;
    const { titulo, descripcion, prioridad, completada } = req.body || {};

    const cambios = {};

    if (titulo !== undefined) {
        if (typeof titulo !== 'string' || titulo.trim() === '') {
            return res.status(400).json({
                error: 'El título es obligatorio'
            });
        }
        cambios.titulo = titulo.trim();
    }

    if (descripcion !== undefined) {
        if (typeof descripcion !== 'string') {
            return res.status(400).json({
                error: 'Descripción no válida'
            });
        }
        cambios.descripcion = descripcion.trim();
    }

    if (prioridad !== undefined) {
        if (!['high', 'medium', 'low'].includes(prioridad)) {
            return res.status(400).json({
                error: 'Prioridad no válida'
            });
        }
        cambios.prioridad = prioridad;
    }

    if (completada !== undefined) {
        if (typeof completada !== 'boolean') {
            return res.status(400).json({
                error: 'Estado no válido'
            });
        }
        cambios.completada = completada;
    }

    if (Object.keys(cambios).length === 0) {
        return res.status(400).json({
            error: 'No hay campos válidos para actualizar'
        });
    }

    const tarea = taskService.actualizarTarea(id, cambios);

    res.status(200).json(tarea);
}
module.exports = {
    obtenerTodas,
    crearTarea,
    eliminarTarea,
    actualizarTarea
};