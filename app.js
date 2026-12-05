// Referencias a los elementos del DOM
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskDescription = document.getElementById("task-description");
const taskList = document.getElementById("task-list");
const taskTemplate = document.getElementById("task-template");

const filterAll = document.getElementById("filter-all");
const filterPending = document.getElementById("filter-pending");
const filterCompleted = document.getElementById("filter-completed");

const totalTasks = document.getElementById("total-tasks");
const pendingTasks = document.getElementById("pending-tasks");
const completedTasks = document.getElementById("completed-tasks");
const progressBar = document.getElementById("progress-bar");
const progressTrack = document.getElementById("progress-track");
const progressPercent = document.getElementById("progress-percent");

// Variables de la aplicación
const STORAGE_KEY = "taskflow-tasks";
let tasks = loadTasks();
let currentFilter = "all";

// Recuperar tareas de LocalStorage
function loadTasks() {
    try {
        // Lee el texto guardado en LocalStorage con la clave de las tareas
        const savedTasks = localStorage.getItem(STORAGE_KEY);
        // Convierte el JSON a un array; si no hay datos, usa una lista vacía
        const data = JSON.parse(savedTasks || "[]");
        // Devuelve las tareas solo si el valor recuperado es un array.
        // Las tareas antiguas no tienen descripción: se conserva el resto y se usa cadena vacía.
        if (!Array.isArray(data)) {
            return [];
        }

        return data
            .filter(task => task && typeof task === "object")
            .map(task => ({
                ...task,
                description: typeof task.description === "string" ? task.description : ""
            }));
    } catch (error) {
        // Si LocalStorage o el JSON fallan, registra el error y evita romper la app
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
/**
 * Crea una nueva tarea y actualiza la aplicación.
 * @param {string} text - Título de la tarea.
 * @param {string} description - Descripción opcional.
 */
function addTask(text, description = "") {
    if (typeof text !== "string" || text.trim() === "") {
        return;
    }

    if (typeof description !== "string") {
        return;
    }

    const newTask = {
        id: crypto.randomUUID(),
        text: text.trim(),
        description: description.trim(),
        completed: false
    };

    tasks.push(newTask);

    if (currentFilter === "completed") {
        currentFilter = "all";
    }

    saveTasks();
    renderTasks();
}


// Cambiar el estado de una tarea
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
        const description = clone.querySelector(".task-description");
        const deleteButton = clone.querySelector(".delete-task");

        text.textContent = task.text;
        const taskDescriptionText = task.description || "";
        description.textContent = taskDescriptionText;
        description.hidden = taskDescriptionText === "";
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
// Evento para añadir tareas
taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = taskInput.value.trim();
    const description = taskDescription.value.trim();

    if (text === "") {
        return;
    }

 addTask(text, description);

 taskForm.reset();
    taskInput.focus();
    });
 // Cambiar el filtro seleccionado
function changeFilter(filter) {
    currentFilter = filter;
    renderTasks();
}

// Eventos de los filtros
filterAll.addEventListener("click", () => changeFilter("all"));
filterPending.addEventListener("click", () => changeFilter("pending"));
filterCompleted.addEventListener("click", () => changeFilter("completed"));
// Inicializar la aplicación
renderTasks();  