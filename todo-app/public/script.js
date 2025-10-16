let todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';

  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="${todo.completed ? 'done' : ''}">${todo.text}</span>
      <small>Due: ${todo.dueDate || 'None'} | Priority: ${todo.priority}</small>
      <button onclick="toggleComplete(${index})">✅</button>
      <button onclick="deleteTask(${index})">🗑️</button>
    `;
    taskList.appendChild(li);
  });
}

function addTask() {
  const taskInput = document.getElementById('taskInput');
  const dueDateInput = document.getElementById('dueDateInput');
  const priorityInput = document.getElementById('priorityInput');

  const text = taskInput.value.trim();
  if (!text) return alert('Please enter a task');

  const newTask = {
    text,
    dueDate: dueDateInput.value,
    priority: priorityInput.value,
    completed: false
  };

  todos.push(newTask);
  saveTodos();
  renderTodos();

  // Clear inputs
  taskInput.value = '';
  dueDateInput.value = '';
  priorityInput.value = 'medium';
}

function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  saveTodos();
  renderTodos();
}

function deleteTask(index) {
  todos.splice(index, 1);
  saveTodos();
  renderTodos();
}

document.getElementById('addTaskBtn').addEventListener('click', addTask);

// Initial render
renderTodos();
