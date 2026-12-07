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
module.exports = {
    obtenerTodas,
    crearTarea,
    eliminarTarea
};