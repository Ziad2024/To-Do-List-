const todoInput = document.getElementById("todoInput");
const searchInput = document.getElementById("searchInput");
const todoList = document.getElementById("todoList");
const addBtn = document.getElementById("addBtn");
const filterButtons = document.querySelectorAll(".filters button");

let todos = [];
let filter = "all";
let editId = null;

function renderTodos() {
  todoList.innerHTML = "";

  const filtered = todos
    .filter(todo => {
      if (filter === "completed") return todo.completed;
      if (filter === "uncompleted") return !todo.completed;
      return true;
    })
    .filter(todo =>
      todo.text.toLowerCase().includes(searchInput.value.toLowerCase())
    );

  filtered.forEach(todo => {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.completed ? "completed" : ""}`;

    li.innerHTML = `
      <label class="todo-label">
        <input type="checkbox" ${todo.completed ? "checked" : ""} />
        <span>${todo.text}</span>
      </label>
      <div class="actions">
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
      </div>
    `;

    // Toggle complete
    li.querySelector("input").addEventListener("change", () => {
      todo.completed = !todo.completed;
      renderTodos();
    });

    // Delete
    li.querySelector(".delete").addEventListener("click", () => {
      todos = todos.filter(t => t.id !== todo.id);
      renderTodos();
    });

    // Edit
    li.querySelector(".edit").addEventListener("click", () => {
      todoInput.value = todo.text;
      editId = todo.id;
      addBtn.textContent = "Update";
    });

    todoList.appendChild(li);
  });
}

/* Add / Update */
addBtn.addEventListener("click", () => {
  const text = todoInput.value.trim();
  if (!text) return;

  if (editId) {
    todos = todos.map(todo =>
      todo.id === editId ? { ...todo, text } : todo
    );
    editId = null;
    addBtn.textContent = "Add";
  } else {
    todos.push({
      id: Date.now(),
      text,
      completed: false
    });
  }

  todoInput.value = "";
  renderTodos();
});

/* Enter key */
todoInput.addEventListener("keydown", e => {
  if (e.key === "Enter") addBtn.click();
});

/* Search */
searchInput.addEventListener("input", renderTodos);

/* Filters */
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.filter;
    renderTodos();
  });
});
