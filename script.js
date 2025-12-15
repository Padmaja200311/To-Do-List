const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const modeToggle = document.getElementById("modeToggle");

// Load saved tasks
document.addEventListener("DOMContentLoaded", loadTasks);

// Events
addBtn.addEventListener("click", addTask);
modeToggle.addEventListener("click", toggleMode);

// Add Task
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    createTask(taskText, false);
    saveTasks();
    taskInput.value = "";
}

// Create Task
function createTask(text, completed) {
    const li = document.createElement("li");
    li.textContent = text;

    if (completed) {
        li.classList.add("completed");
    }

    // Mark as complete
    li.addEventListener("click", () => {
        li.classList.toggle("completed");
        saveTasks();
    });

    const actions = document.createElement("div");
    actions.className = "actions";

    // Edit
    const editBtn = document.createElement("span");
    editBtn.textContent = "✏️";
    editBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const newText = prompt("Edit task:", li.firstChild.textContent);
        if (newText) {
            li.firstChild.textContent = newText;
            saveTasks();
        }
    });

    // Delete
    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "❌";
    deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
        saveTasks();
    });

    actions.append(editBtn, deleteBtn);
    li.appendChild(actions);
    taskList.appendChild(li);
}

// Save to localStorage
function saveTasks() {
    const tasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load from localStorage
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => createTask(task.text, task.completed));
}

// Dark Mode
function toggleMode() {
    document.body.classList.toggle("dark");
}
