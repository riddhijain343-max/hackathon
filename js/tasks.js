
/* ==================================
   SKILLTRACK - TASKS
================================== */

let tasks = [
    {
        id: 1,
        name: "Complete C++ assignment",
        deadline: "2026-10-18",
        completed: false
    },
    {
        id: 2,
        name: "Prepare Digital Electronics notes",
        deadline: "2026-10-20",
        completed: false
    },
    {
        id: 3,
        name: "Submit Python mini project",
        deadline: "2026-10-22",
        completed: true
    }
];

// Get HTML elements
const taskForm = document.getElementById("task-form");
const addTaskButton = document.getElementById("add-task-btn");
const taskNameInput = document.getElementById("task-name");
const taskDeadlineInput = document.getElementById("task-deadline");
const taskList = document.getElementById("task-list");

// Show or hide the task form
if (addTaskButton && taskForm) {
    addTaskButton.addEventListener("click", () => {
        taskForm.classList.toggle("hidden");
    });
}

// Display tasks
function renderTasks() {
    if (!taskList) return;

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = `
            <p class="empty-state">No tasks yet. Add your first task!</p>
        `;
    }

    tasks.forEach((task) => {
        const taskItem = document.createElement("div");
        taskItem.className = "task-item";

        taskItem.innerHTML = `
            <div class="task-info">
                <h4 class="${task.completed ? "task-completed" : ""}">
                    ${escapeTaskText(task.name)}
                </h4>
                <p>Deadline: ${task.deadline || "Not set"}</p>
            </div>

            <div class="task-actions">
                <button
                    class="btn-secondary"
                    data-action="toggle"
                    data-id="${task.id}"
                >
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button
                    class="btn-danger"
                    data-action="delete"
                    data-id="${task.id}"
                >
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(taskItem);
    });

    updateTaskStats();
}

// Safely display task names as text
function escapeTaskText(value) {
    const element = document.createElement("span");
    element.textContent = value;
    return element.innerHTML;
}

// Add a new task
if (taskForm) {
    taskForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = taskNameInput.value.trim();
        const deadline = taskDeadlineInput.value;

        if (!name) {
            alert("Please enter a task name.");
            return;
        }

        tasks.push({
            id: Date.now(),
            name: name,
            deadline: deadline,
            completed: false
        });

        renderTasks();
        taskForm.reset();
        taskForm.classList.add("hidden");
    });
}

// Complete or delete tasks
if (taskList) {
    taskList.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const taskId = Number(button.dataset.id);
        const action = button.dataset.action;

        if (action === "toggle") {
            tasks = tasks.map((task) => {
                if (task.id === taskId) {
                    return {
                        ...task,
                        completed: !task.completed
                    };
                }

                return task;
            });
        }

        if (action === "delete") {
            tasks = tasks.filter((task) => task.id !== taskId);
        }

        renderTasks();
    });
}

// Update task count on dashboard
function updateTaskStats() {
    const taskStat = document.getElementById("tasks-stat");

    if (taskStat) {
        const pendingTasks = tasks.filter(
            (task) => !task.completed
        ).length;

        taskStat.textContent = pendingTasks;
    }

    // Show the same tasks in the dashboard widget
    const dashboardTasks = document.getElementById("dashboard-tasks");

    if (dashboardTasks) {
        const pendingTasks = tasks.filter(
            (task) => !task.completed
        );

        dashboardTasks.innerHTML = pendingTasks.length
            ? pendingTasks.slice(0, 3).map((task) => `
                <div class="task-item">
                    <div class="task-info">
                        <h4>${escapeTaskText(task.name)}</h4>
                        <p>Deadline: ${task.deadline || "Not set"}</p>
                    </div>
                </div>
            `).join("")
            : `<p class="empty-state">All tasks completed!</p>`;
    }
}

// Load tasks when the page opens
renderTasks();
