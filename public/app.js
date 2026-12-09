import {
    getTasks,
    createTask,
    updateTask,
    deleteTask as removeTaskFromApi
} from "./src/api/client.js";
// Referencias a los elementos del DOM
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskDescription = document.getElementById("task-description");
const taskPriority = document.getElementById("task-priority");
const taskSearchInput = document.getElementById("task-search-input");
const taskSearchStatus = document.getElementById("task-search-status");
const taskList = document.getElementById("task-list");
const taskTemplate = document.getElementById("task-template");

const filterAll = document.getElementById("filter-all");
const filterPending = document.getElementById("filter-pending");
const filterCompleted = document.getElementById("filter-completed");
const priorityFilterAll = document.getElementById("priority-filter-all");
const priorityFilterHigh = document.getElementById("priority-filter-high");
const priorityFilterMedium = document.getElementById("priority-filter-medium");
const priorityFilterLow = document.getElementById("priority-filter-low");

const totalTasks = document.getElementById("total-tasks");
const pendingTasks = document.getElementById("pending-tasks");
const completedTasks = document.getElementById("completed-tasks");
const progressBar = document.getElementById("progress-bar");
const progressTrack = document.getElementById("progress-track");
const progressPercent = document.getElementById("progress-percent");

// Variables de la aplicación
const PRIORITIES = ["high", "medium", "low"];

const PRIORITY_LABELS = {
    high: "Alta",
    medium: "Media",
    low: "Baja"
};

const networkStatus = document.getElementById("network-status");

let tasks = [];
let currentFilter = "all";
let currentPriorityFilter = "all";
let editingTaskId = null;
let networkBusy = false;

// Adaptar los datos del backend al frontend
function normalizeTask(task) {
    return {
        id: task.id,
        text: task.titulo,
        description: task.descripcion || "",
        priority: PRIORITIES.includes(task.prioridad)
            ? task.prioridad
            : "medium",
        completed: task.completada === true
    };
}

// Mostrar el estado de la comunicación
function setNetworkStatus(message, state) {
    networkStatus.textContent = message;
    networkStatus.dataset.state = state;
}
// Controlar los botones durante las peticiones
function setNetworkBusy(busy) {
    networkBusy = busy;

    taskForm.querySelector('button[type="submit"]').disabled = busy;

    taskList.querySelectorAll("button, input, textarea, select")
        .forEach(control => {
            control.disabled = busy ||
                (control.matches(".task-checkbox") &&
                control.closest(".task-item").classList.contains("editing"));
        });
}
// Gestionar las operaciones de red
async function runNetwork(action, successMessage) {
    if (networkBusy) {
        return false;
    }

setNetworkBusy(true);
    setNetworkStatus("Procesando petición...", "loading");

    try {
        await action();
        setNetworkStatus(successMessage, "success");
        return true;
    } catch (error) {
        const message = error instanceof TypeError
            ? "No se pudo conectar con el servidor."
            : error.message;

        setNetworkStatus(message, "error");
        return false;
    } finally {
        setNetworkBusy(false);
    }
}

// Recuperar tareas desde la API
async function loadTasks() {
    return runNetwork(async () => {
        const data = await getTasks();
        tasks = data.map(normalizeTask);
        renderTasks();
    }, "Tareas cargadas correctamente.");
}

// Crear una tarea
async function addTask(text, description = "", priority = "medium") {
    if (typeof text !== "string" || text.trim() === "") {
        return false;
    }

    if (typeof description !== "string") {
        return false;
    }

    if (!PRIORITIES.includes(priority)) {
        priority = "medium";
    }

    return runNetwork(async () => {
        const newTask = await createTask({
            titulo: text.trim(),
            descripcion: description.trim(),
            prioridad: priority
        });

        tasks.push(normalizeTask(newTask));

        if (currentFilter === "completed") {
            currentFilter = "all";
        }

        renderTasks();
    }, "Tarea creada correctamente.");
}

// Cambiar el estado de una tarea
async function toggleTask(id) {
    const task = tasks.find(task => task.id === id);

    if (!task) {
        return false;
    }

    return runNetwork(async () => {
        const updatedTask = await updateTask(id, {
            completada: !task.completed
        });

        Object.assign(task, normalizeTask(updatedTask));

        renderTasks(id);
    }, "Estado actualizado correctamente.");
}

// Eliminar una tarea
async function deleteTask(id) {
    return runNetwork(async () => {
        await removeTaskFromApi(id);

        tasks = tasks.filter(task => task.id !== id);

        renderTasks();
        taskInput.focus();
    }, "Tarea eliminada correctamente.");
}

// Filtrar las tareas
function getFilteredTasks() {
    let filteredTasks = tasks;

    if (currentFilter === "pending") {
        filteredTasks = filteredTasks.filter(task => !task.completed);
    } else if (currentFilter === "completed") {
        filteredTasks = filteredTasks.filter(task => task.completed);
    }

    if (currentPriorityFilter !== "all") {
        filteredTasks = filteredTasks.filter(
            task => task.priority === currentPriorityFilter
        );
    }

    const query = normalizeSearchText(taskSearchInput.value);
    if (query === "") {
        return filteredTasks;
    }

    return filteredTasks.filter(task => {
        const searchableText = normalizeSearchText(
            `${task.text} ${task.description || ""}`
        );
        return searchableText.includes(query);
    });
}

function normalizeSearchText(text) {
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

async function editTask(id, title, description, priority) {
    const task = tasks.find(task => task.id === id);

    if (
        !task ||
        typeof title !== "string" ||
        title.trim() === "" ||
        typeof description !== "string" ||
        !PRIORITIES.includes(priority)
    ) {
        return false;
    }

    return runNetwork(async () => {
        const updatedTask = await updateTask(id, {
            titulo: title.trim(),
            descripcion: description.trim(),
            prioridad: priority
        });

        Object.assign(task, normalizeTask(updatedTask));

        editingTaskId = null;
        renderTasks(id, ".edit-task");

    }, "Tarea editada correctamente.");
}

// Mostrar las tareas en el DOM
function renderTasks(focusId = null, focusSelector = ".task-checkbox") {
    taskList.innerHTML = "";

    const filteredTasks = getFilteredTasks();
    let elementToFocus = null;
    taskSearchStatus.textContent = filteredTasks.length === 1
        ? "Se muestra 1 tarea."
        : `Se muestran ${filteredTasks.length} tareas.`;

    if (filteredTasks.length === 0) {
        const emptyState = document.createElement("li");
        emptyState.className = "empty-state";
        emptyState.textContent = taskSearchInput.value.trim()
            ? "No se encontraron tareas."
            : "No hay tareas en este filtro.";
        taskList.appendChild(emptyState);
    }

    filteredTasks.forEach(task => {
        const clone = taskTemplate.content.cloneNode(true);

        const item = clone.querySelector(".task-item");
        const checkbox = clone.querySelector(".task-checkbox");
        const text = clone.querySelector(".task-text");
        const priority = clone.querySelector(".task-priority");
        const description = clone.querySelector(".task-description");
        const display = clone.querySelector(".task-display");
        const editForm = clone.querySelector(".task-edit-form");
        const editTitle = clone.querySelector(".edit-task-title");
        const editDescription = clone.querySelector(".edit-task-description");
        const editPriority = clone.querySelector(".edit-task-priority");
        const editError = clone.querySelector(".edit-error");
        const cancelEditButton = clone.querySelector(".cancel-edit");
        const editButton = clone.querySelector(".edit-task");
        const deleteButton = clone.querySelector(".delete-task");
        const isEditing = task.id === editingTaskId;

        text.textContent = task.text;
        priority.textContent = "Prioridad: " + PRIORITY_LABELS[task.priority];
        priority.classList.add("priority-" + task.priority);
        const taskDescriptionText = task.description || "";
        description.textContent = taskDescriptionText;
        description.hidden = taskDescriptionText === "";
        checkbox.checked = task.completed;
        checkbox.disabled = isEditing;
checkbox.setAttribute("aria-label", "Cambiar estado de " + task.text);
        editButton.setAttribute("aria-label", "Editar " + task.text);
        deleteButton.setAttribute("aria-label", "Eliminar " + task.text);

        item.classList.toggle("completed", task.completed);
        item.classList.toggle("editing", isEditing);
        display.hidden = isEditing;
        editForm.hidden = !isEditing;
        editButton.hidden = isEditing;
        deleteButton.hidden = isEditing;

        if (isEditing) {
            editTitle.value = task.text;
            editDescription.value = task.description || "";
            editPriority.value = task.priority;
        }

        checkbox.addEventListener("change", async () => {
    const updated = await toggleTask(task.id);

    if (!updated) {
        checkbox.checked = task.completed;
    }
});

        editButton.addEventListener("click", () => {
            editingTaskId = task.id;
            renderTasks(task.id, ".edit-task-title");
        });

        editForm.addEventListener("submit", async event => {
            event.preventDefault();

            if (!(await editTask(task.id, editTitle.value, editDescription.value, editPriority.value))) {
                const titleIsInvalid = editTitle.value.trim() === "";
                editTitle.setAttribute("aria-invalid", String(titleIsInvalid));
                editError.textContent = titleIsInvalid
                    ? "El título es obligatorio."
                    : "No se pudieron guardar los cambios. Inténtalo de nuevo.";
                editError.hidden = false;
            }
        });

        cancelEditButton.addEventListener("click", () => {
            editingTaskId = null;
            renderTasks(task.id, ".edit-task");
        });

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        taskList.appendChild(clone);

        if (task.id === focusId) {
            elementToFocus = clone.querySelector(focusSelector);
        }
    });

    updateStatistics();
    updateFilters();
    updatePriorityFilters();

    if (focusId !== null) {
        if (elementToFocus) {
            elementToFocus.focus();
        } else if (focusSelector === ".edit-task") {
            taskSearchInput.focus();
        } else {
            taskInput.focus();
        }
    }
}

// Actualizar las estadísticas
function updateStatistics() {
    const total = tasks.length;
    const completedCount = tasks.filter(task => task.completed).length;
    const pendingCount = total - completedCount;

    const percent = total === 0
        ? 0
        : Math.round((completedCount / total) * 100);

    totalTasks.textContent = total;
    pendingTasks.textContent = pendingCount;
    completedTasks.textContent = completedCount;

    progressBar.style.width = percent + "%";
    progressPercent.textContent = percent + "%";

    progressTrack.setAttribute("aria-valuenow", String(percent));
    progressTrack.setAttribute(
        "aria-valuetext",
        percent + "% de tareas completadas"
    );
}

// Actualizar el filtro seleccionado
function updateFilters() {
    const filters = [
        [filterAll, "all"],
        [filterPending, "pending"],
        [filterCompleted, "completed"]
    ];

    filters.forEach(([button, filter]) => {
        const active = currentFilter === filter;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", active);
    });
}

function updatePriorityFilters() {
    const filters = [
        [priorityFilterAll, "all"],
        [priorityFilterHigh, "high"],
        [priorityFilterMedium, "medium"],
        [priorityFilterLow, "low"]
    ];

    filters.forEach(([button, priority]) => {
        const active = currentPriorityFilter === priority;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", active);
    });
}
// Evento para añadir tareas
taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const text = taskInput.value.trim();
    const description = taskDescription.value.trim();
    const priority = taskPriority.value;

    if (text === "") {
        return;
    }

    const created = await addTask(text, description, priority);

    if (created) {
        taskForm.reset();
        taskInput.focus();
    }
});
 // Cambiar el filtro seleccionado
function changeFilter(filter) {
    currentFilter = filter;
    renderTasks();
}

function changePriorityFilter(priority) {
    currentPriorityFilter = priority;
    renderTasks();
}

// Eventos de los filtros
filterAll.addEventListener("click", () => changeFilter("all"));
filterPending.addEventListener("click", () => changeFilter("pending"));
filterCompleted.addEventListener("click", () => changeFilter("completed"));
priorityFilterAll.addEventListener("click", () => changePriorityFilter("all"));
priorityFilterHigh.addEventListener("click", () => changePriorityFilter("high"));
priorityFilterMedium.addEventListener("click", () => changePriorityFilter("medium"));
priorityFilterLow.addEventListener("click", () => changePriorityFilter("low"));

taskSearchInput.addEventListener("input", () => {
    renderTasks();
});
// Inicializar la aplicación
loadTasks();