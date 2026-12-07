const taskService = require('../services/task.service');

function obtenerTodas(req, res) {
    const tareas = taskService.obtenerTodas();

    res.status(200).json(tareas);
}
function crearTarea(req, res) {
    const { titulo } = req.body || {};
    

    if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
        return res.status(400).json({
            error: 'El título es obligatorio'
        });
    }

    const nuevaTarea = taskService.crearTarea(req.body);

    res.status(201).json(nuevaTarea);
}
function eliminarTarea(req, res) {
    const { id } = req.params;

    taskService.eliminarTarea(id);

    res.status(204).send();
}
module.exports = {
    obtenerTodas,
    crearTarea,
    eliminarTarea
};