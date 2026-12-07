let tasks = [];
function obtenerTodas() {
    return tasks;
}
function crearTarea(data) {
    const nuevaTarea = {
        ...data,
        id: Date.now(),
        completada: false
};
tasks.push(nuevaTarea);
return nuevaTarea;
}
function eliminarTarea(id) {
    const indice = tasks.findIndex(
        tarea => tarea.id === Number(id)
    );
    if (indice === -1) {
        throw new Error('NOT_FOUND');
    }
    tasks.splice(indice, 1);
}
function actualizarTarea(id, data) {
    const tarea = tasks.find(
        tarea => tarea.id === Number(id)
    );

    if (!tarea) {
        throw new Error('NOT_FOUND');
    }

    Object.assign(tarea, data);

    return tarea;
}
module.exports = {
    obtenerTodas,
    crearTarea,
    eliminarTarea,
    actualizarTarea
};