document.addEventListener("DOMContentLoaded", () => {
    const todoForm = document.getElementById("todoForm");
    const todoInput = document.getElementById("todoInput");
    const todoList = document.getElementById("todoList");

    let todos = JSON.parse(localStorage.getItem("todos")) || [];

    const renderTodos = () => {
        todoList.innerHTML = "";
        todos.forEach((todo, i) => {
            const li = document.createElement("li");
            li.textContent = todo.text;
            if (todo.completed) li.classList.add("completed");

            const actions = document.createElement("div");
            const toggleBtn = document.createElement("button");
            toggleBtn.textContent = todo.completed ? "Undo" : "Done";
            toggleBtn.addEventListener("click", () => {
                todos[i].completed = !todos[i].completed;
                saveTodos();
            });

            const delBtn = document.createElement("button");
            delBtn.textContent = "✖";
            delBtn.addEventListener("click", () => {
                todos.splice(i, 1);
                saveTodos();
            });

            actions.appendChild(toggleBtn);
            actions.appendChild(delBtn);
            li.appendChild(actions);
            todoList.appendChild(li);
        });
    };

    const saveTodos = () => {
        localStorage.setItem("todos", JSON.stringify(todos));
        renderTodos();
    };

    todoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (text) {
            todos.push({ text, completed: false });
            saveTodos();
            todoInput.value = " ";
        }
    });

    renderTodos();
});