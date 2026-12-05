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
const STORAGE_KEY = "taskflow-tasks";
const PRIORITIES = ["high", "medium", "low"];
const PRIORITY_LABELS = {
    high: "Alta",
    medium: "Media",
    low: "Baja"
};
let tasks = loadTasks();
let currentFilter = "all";
let currentPriorityFilter = "all";
let editingTaskId = null;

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

        let needsPriorityMigration = false;
        const loadedTasks = data
            .filter(task => task && typeof task === "object")
            .map(task => {
                const priority = PRIORITIES.includes(task.priority)
                    ? task.priority
                    : "medium";

                if (priority !== task.priority) {
                    needsPriorityMigration = true;
                }

                return {
                    ...task,
                    description: typeof task.description === "string" ? task.description : "",
                    priority
                };
            });

        if (needsPriorityMigration) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(loadedTasks));
            } catch (error) {
                console.error("Error al guardar la prioridad predeterminada:", error);
            }
        }

        return loadedTasks;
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
        return true;
    } catch (error) {
        console.error("Error al guardar las tareas:", error);
        return false;
    }
}
/**
 * Crea una nueva tarea y actualiza la aplicación.
 * @param {string} text - Título de la tarea.
 * @param {string} description - Descripción opcional.
 * @param {"high"|"medium"|"low"} priority - Prioridad de la tarea.
 */
function addTask(text, description = "", priority = "medium") {
    if (typeof text !== "string" || text.trim() === "") {
        return;
    }

    if (typeof description !== "string") {
        return;
    }

    if (!PRIORITIES.includes(priority)) {
        priority = "medium";
    }

    const newTask = {
        id: crypto.randomUUID(),
        text: text.trim(),
        description: description.trim(),
        priority,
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

/**
 * Actualiza una tarea existente y devuelve si los cambios se guardaron.
 * @param {string} id - Identificador de la tarea.
 * @param {string} title - Nuevo título obligatorio.
 * @param {string} description - Nueva descripción opcional.
 * @param {"high"|"medium"|"low"} priority - Nueva prioridad.
 * @returns {boolean}
 */
function editTask(id, title, description, priority) {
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

    const previousValues = {
        text: task.text,
        description: task.description,
        priority: task.priority
    };

    task.text = title.trim();
    task.description = description.trim();
    task.priority = priority;

    if (!saveTasks()) {
        Object.assign(task, previousValues);
        return false;
    }

    editingTaskId = null;
    renderTasks(id, ".edit-task");
    return true;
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

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        editButton.addEventListener("click", () => {
            editingTaskId = task.id;
            renderTasks(task.id, ".edit-task-title");
        });

        editForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!editTask(task.id, editTitle.value, editDescription.value, editPriority.value)) {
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
taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = taskInput.value.trim();
    const description = taskDescription.value.trim();
    const priority = taskPriority.value;

    if (text === "") {
        return;
    }

 addTask(text, description, priority);

 taskForm.reset();
    taskInput.focus();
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
renderTasks();  