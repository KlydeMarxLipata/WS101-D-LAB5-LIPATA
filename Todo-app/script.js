const backendUrl = "http://localhost:8080/users/darshan/todos";

async function loadTodos() {
    try {
        const response = await fetch(backendUrl);
        const todos = await response.json();
        renderTodos(todos);
    } catch (error) {
        console.error("Error loading todos:", error);
    }
}

// Add a new task
async function addTodo() {
    const input = document.getElementById("task-input");
    const taskText = input.value.trim();

    if (!taskText) return; // Don't add empty tasks

    const newTodo = {
        description: taskText,
        done: false,
        targetDate: new Date().toISOString().split("T")[0],
    };

    try {
        const response = await fetch(backendUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newTodo),
        });

        if (response.ok) {
            input.value = ""; 
            loadTodos(); // Reload the tasks
        } else {
            alert("Failed to add task");
        }
    } catch (error) {
        console.error("Error adding todo:", error);
    }
}

// Toggle task completion
async function toggleTodoCompletion(id, currentStatus) {
    const updatedTodo = {
        done: !currentStatus,
    };

    try {
        await fetch(`${backendUrl}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedTodo),
        });
        loadTodos(); // Reload the tasks
    } catch (error) {
        console.error("Error toggling task:", error);
    }
}

// Delete a task
async function deleteTodo(id) {
    try {
        await fetch(`${backendUrl}/${id}`, { method: "DELETE" });
        loadTodos(); // Reload the tasks
    } catch (error) {
        console.error("Error deleting todo:", error);
    }
}

function renderTodos(todos) {
    const taskList = document.getElementById("task-list");
    taskList.innerHTML = ""; // Clear current list

    if (todos.length === 0) {
        const li = document.createElement("li");
        li.textContent = "No tasks — add one!";
        taskList.appendChild(li);
    }

    todos.forEach((todo) => {
        const li = document.createElement("li");
        li.className = todo.done ? "completed" : "";  // Add completed class if done

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.done;
        checkbox.addEventListener("change", () => toggleTodoCompletion(todo.id, todo.done));

        const text = document.createElement("span");
        text.textContent = todo.description;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete";
        deleteBtn.textContent = "🗑";
        deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

        li.appendChild(checkbox);
        li.appendChild(text);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

document.getElementById("add-task-btn").addEventListener("click", addTodo);
document.getElementById("task-input").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTodo();
    }
});

// Initial load
loadTodos();
