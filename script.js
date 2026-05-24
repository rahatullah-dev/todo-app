// Load tasks from localStorage when page opens
window.onload = function() {
  loadTasks();
}

function addTask() {
  const input = document.getElementById('taskInput');
  const taskText = input.value.trim();

  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  // Save to localStorage
  const tasks = getTasks();
  tasks.push({ text: taskText, done: false });
  saveTasks(tasks);

  // Show on screen
  renderTasks();
  input.value = '';
}

function renderTasks() {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';

  const tasks = getTasks();

  tasks.forEach(function(task, index) {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

    li.innerHTML = `
      <span>${task.text}</span>
      <div class="task-buttons">
        <button class="done-btn" onclick="toggleDone(${index})">✓</button>
        <button class="delete-btn" onclick="deleteTask(${index})">✗</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function toggleDone(index) {
  const tasks = getTasks();
  tasks[index].done = !tasks[index].done;
  saveTasks(tasks);
  renderTasks();
}

function deleteTask(index) {
  const tasks = getTasks();
  tasks.splice(index, 1);
  saveTasks(tasks);
  renderTasks();
}

function getTasks() {
  return JSON.parse(localStorage.getItem('tasks')) || [];
}

function saveTasks(tasks) {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  renderTasks();
}