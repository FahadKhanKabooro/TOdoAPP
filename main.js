const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const error = document.getElementById("error");

let todos = [];

// ADD TODO
addBtn.addEventListener("click", () => {
  const value = todoInput.value.trim();

  // Validation
  if (value === "") {
    error.textContent = "⚠️ Todo cannot be empty!";
    return;
  }

  error.textContent = "";

  todos.push(value);
  todoInput.value = "";
  renderTodos();
});

// RENDER TODOS
function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach((todo, index) => {
    todoList.innerHTML += `
            <li>
                <span id="todo-${index}">${todo}</span>

                <div class="actions">
                    <button onclick="editTodo(${index})">Edit</button>
                    <button class="delete" onclick="deleteTodo(${index})">Delete</button>
                </div>
            </li>
        `;
  });
}

// DELETE SINGLE TODO
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

// DELETE ALL TODOS
deleteAllBtn.addEventListener("click", () => {
  todos = [];
  renderTodos();
});

// EDIT TODO
function editTodo(index) {
  const newValue = prompt("Edit your todo:", todos[index]);

  if (newValue !== null && newValue.trim() !== "") {
    todos[index] = newValue.trim();
    renderTodos();
  }
}
