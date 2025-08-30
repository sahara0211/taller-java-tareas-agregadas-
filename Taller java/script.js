const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

function createTaskElement(taskText) {
    const li = document.createElement('li');
    li.className = 'task-item';

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = taskText;

    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = 'Eliminar';

    delBtn.addEventListener('click', () => {
        li.remove();
        saveTasks();
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);

    saveTasks();
}

function handleAddTask() {
    const text = taskInput.value.trim();
    if (text !== '') {
        createTaskElement(text);
        taskInput.value = '';
        taskInput.focus();
    }
}

addTaskBtn.addEventListener('click', handleAddTask);
taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleAddTask();
});

function saveTasks() {
    const texts = Array.from(document.querySelectorAll('.task-item .task-text'))
        .map(el => el.textContent);
    localStorage.setItem('tasks', JSON.stringify(texts));
}

function loadTasks() {
    const data = localStorage.getItem('tasks');
    if (!data) return;
    try {
        const items = JSON.parse(data);
        if (Array.isArray(items)) {
            items.forEach(t => createTaskElement(t));
        }
    } catch (err) {
        console.error('No se pudieron cargar las tareas:', err);
    }
}

loadTasks();