// Referencias a los elementos del DOM
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskTemplate = document.getElementById("task-template");

const filterAll = document.getElementById("filter-all");
const filterPending = document.getElementById("filter-pending");
const filterCompleted = document.getElementById("filter-completed");

const totalTasks = document.getElementById("total-tasks");
const pendingTasks = document.getElementById("pending-tasks");
const completedTasks = document.getElementById("completed-tasks");

// Variables de la aplicación
const STORAGE_KEY = "taskflow-tasks";
let tasks = loadTasks();
let currentFilter = "all";

// Recuperar tareas de LocalStorage
function loadTasks() {
    try {
        const savedTasks = localStorage.getItem(STORAGE_KEY);
        const data = JSON.parse(savedTasks || "[]");
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error("Error al recuperar las tareas:", error);
        return [];
    }
}

// Guardar tareas en LocalStorage
function saveTasks() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
        console.error("Error al guardar las tareas:", error);
    }
}
// Crear nueva tarea 
function addTask(text) {
    const newTask = {
        id: crypto.randomUUID(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    if (currentFilter === "completed") {
        currentFilter = "all";
    }
    saveTasks();
    renderTasks();
}
// Cmbiar el estado de una tarea
function toggleTask(id) {
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks(id);
    }

}
// Eliminar una tarea
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
    taskInput.focus();
}
// Filtrar las tareas
function getFilteredTasks() {
    if (currentFilter === "pending") {
        return tasks.filter(task => !task.completed);
    }
    if (currentFilter === "completed") {
        return tasks.filter(task => task.completed);
    }
    return tasks;
}
// Mostrar las tareas en el DOM
function renderTasks(focusId = null) {
    taskList.innerHTML = "";

    const filteredTasks = getFilteredTasks();
    let checkboxToFocus = null;

    filteredTasks.forEach(task => {
        const clone = taskTemplate.content.cloneNode(true);

        const item = clone.querySelector(".task-item");
        const checkbox = clone.querySelector(".task-checkbox");
        const text = clone.querySelector(".task-text");
        const deleteButton = clone.querySelector(".delete-task");

        text.textContent = task.text;
        checkbox.checked = task.completed;
checkbox.setAttribute("aria-label", "Cambiar estado de " + task.text);
        deleteButton.setAttribute("aria-label", "Eliminar " + task.text);

        item.classList.toggle("completed", task.completed);

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        taskList.appendChild(clone);

        if (task.id === focusId) {
            checkboxToFocus = checkbox;
        }
    });

    updateStatistics();
    updateFilters();

    if (focusId !== null) {
        if (checkboxToFocus) {
            checkboxToFocus.focus();
        } else {
            taskInput.focus();
        }
    }
}

// Actualizar las estadísticas
function updateStatistics() {
    totalTasks.textContent = tasks.length;

    pendingTasks.textContent =
        tasks.filter(task => !task.completed).length;

    completedTasks.textContent =
        tasks.filter(task => task.completed).length;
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
// Evento para añadir tareas
taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") {
        return;
    }

 addTask(text);

 taskForm.reset();
    taskInput.focus();
    });
    // Eventos de los filtros
filterAll.addEventListener("click", () => {
    currentFilter = "all";
    renderTasks();
});
filterPending.addEventListener("click", () => {
    currentFilter = "pending";
    renderTasks();
});
filterCompleted.addEventListener("click", () => {
    currentFilter = "completed";
    renderTasks();
});
// Inicializar la aplicación
renderTasks();
