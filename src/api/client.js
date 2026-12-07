const API_URL = "http://localhost:3000/api/v1/tasks";

// Función común para las peticiones HTTP
async function request(path = "", options = {}) {
    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    if (response.status === 204) {
        return null;
    }

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || `Error HTTP ${response.status}`);
    }

    return data;
}

// Consultar tareas
export function getTasks() {
    return request();
}

// Crear tarea
export function createTask(data) {
    return request("", {
        method: "POST",
        body: JSON.stringify(data)
    });
}

// Actualizar tarea
export function updateTask(id, data) {
    return request(`/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data)
    });
}

// Eliminar tarea
export function deleteTask(id) {
    return request(`/${id}`, {
        method: "DELETE"
    });
}