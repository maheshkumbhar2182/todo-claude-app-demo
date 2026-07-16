// Grab the elements we need from the page
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// This array holds all our tasks in memory
let tasks = [];

// Draws the current list of tasks onto the page
function renderTasks() {
  todoList.innerHTML = '';

  if (tasks.length === 0) {
    const emptyMessage = document.createElement('li');
    emptyMessage.textContent = 'No tasks yet. Add one above!';
    emptyMessage.classList.add('empty-message');
    todoList.appendChild(emptyMessage);
    return;
  }

  tasks.forEach((task, index) => {
    const listItem = document.createElement('li');

    // Checkbox to mark the task as completed
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleTask(index));

    // Text label for the task
    const taskText = document.createElement('span');
    taskText.textContent = task.text;
    taskText.classList.add('task-text');
    if (task.completed) {
      taskText.classList.add('completed');
    }
    taskText.addEventListener('click', () => toggleTask(index));

    // Button to delete the task
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.addEventListener('click', () => deleteTask(index));

    listItem.appendChild(checkbox);
    listItem.appendChild(taskText);
    listItem.appendChild(deleteBtn);
    todoList.appendChild(listItem);
  });
}

// Adds a new task to the list
function addTask(text) {
  tasks.push({ text: text, completed: false });
  renderTasks();
}

// Flips a task's completed state
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// Removes a task from the list
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Handle the form submission for adding a new task
todoForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = todoInput.value.trim();
  if (text === '') {
    return;
  }

  addTask(text);
  todoInput.value = '';
  todoInput.focus();
});

// Initial render (shows the "no tasks" message)
renderTasks();
