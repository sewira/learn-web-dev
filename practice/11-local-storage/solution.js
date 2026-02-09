/*
================================================
SOLUTION: LOCAL STORAGE - TODO APP
================================================
*/

const STORAGE_KEY = 'todos';
let todos = [];

// DOM Elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const itemsLeft = document.getElementById('items-left');
const clearCompletedBtn = document.getElementById('clear-completed');
const storageDisplay = document.getElementById('storage-display');
const clearStorageBtn = document.getElementById('clear-storage');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';


// ============================================
// EXERCISE 1: LOAD TODOS FROM LOCALSTORAGE
// ============================================
function loadTodos() {
    // Get stored data
    const stored = localStorage.getItem(STORAGE_KEY);

    // Parse if exists, otherwise empty array
    if (stored) {
        try {
            todos = JSON.parse(stored);
        } catch (e) {
            console.error('Error parsing stored todos:', e);
            todos = [];
        }
    } else {
        todos = [];
    }

    // Shorter version:
    // todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}


// ============================================
// EXERCISE 2: SAVE TODOS TO LOCALSTORAGE
// ============================================
function saveTodos() {
    // Convert to JSON string and save
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));

    // Update display
    updateStorageDisplay();
}


// ============================================
// EXERCISE 3: ADD NEW TODO
// ============================================
function addTodo(text) {
    // Create new todo object
    const newTodo = {
        id: Date.now(),           // Unique ID based on timestamp
        text: text,                // The todo text
        completed: false,          // Not completed by default
        createdAt: new Date().toISOString()  // Bonus: track creation time
    };

    // Add to beginning of array (newest first)
    todos.unshift(newTodo);

    // Save to localStorage
    saveTodos();

    // Update the UI
    renderTodos();
}


// ============================================
// EXERCISE 4: TOGGLE TODO COMPLETED
// ============================================
function toggleTodo(id) {
    // Find the todo by id
    const todo = todos.find(t => t.id === id);

    if (todo) {
        // Toggle completed status
        todo.completed = !todo.completed;

        // Save to localStorage
        saveTodos();

        // Update the UI
        renderTodos();
    }
}


// ============================================
// EXERCISE 5: DELETE TODO
// ============================================
function deleteTodo(id) {
    // Filter out the todo with matching id
    todos = todos.filter(t => t.id !== id);

    // Save to localStorage
    saveTodos();

    // Update the UI
    renderTodos();
}


// ============================================
// EXERCISE 6: CLEAR COMPLETED TODOS
// ============================================
function clearCompleted() {
    // Keep only incomplete todos
    todos = todos.filter(t => !t.completed);

    // Save to localStorage
    saveTodos();

    // Update the UI
    renderTodos();
}


// ============================================
// RENDER FUNCTIONS
// ============================================
function renderTodos() {
    let filteredTodos = todos;

    if (currentFilter === 'active') {
        filteredTodos = todos.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTodos = todos.filter(t => t.completed);
    }

    todoList.innerHTML = '';

    if (filteredTodos.length === 0) {
        todoList.innerHTML = `
            <li class="empty-state">
                <span>📝</span>
                ${todos.length === 0 ? 'No todos yet. Add one above!' : 'No todos match this filter.'}
            </li>
        `;
    } else {
        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <div class="todo-checkbox" data-id="${todo.id}">
                    ${todo.completed ? '✓' : ''}
                </div>
                <span class="todo-text">${escapeHtml(todo.text)}</span>
                <button class="delete-btn" data-id="${todo.id}">×</button>
            `;
            todoList.appendChild(li);
        });
    }

    const activeCount = todos.filter(t => !t.completed).length;
    itemsLeft.textContent = `${activeCount} item${activeCount !== 1 ? 's' : ''} left`;
}

function updateStorageDisplay() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        try {
            const parsed = JSON.parse(stored);
            storageDisplay.textContent = JSON.stringify(parsed, null, 2);
        } catch (e) {
            storageDisplay.textContent = stored;
        }
    } else {
        storageDisplay.textContent = '(empty)';
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}


// ============================================
// EVENT LISTENERS
// ============================================
todoForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (text) {
        addTodo(text);
        todoInput.value = '';
    }
});

todoList.addEventListener('click', function (e) {
    if (e.target.classList.contains('todo-checkbox')) {
        const id = parseInt(e.target.dataset.id);
        toggleTodo(id);
    }

    if (e.target.classList.contains('delete-btn')) {
        const id = parseInt(e.target.dataset.id);
        deleteTodo(id);
    }
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentFilter = this.dataset.filter;
        renderTodos();
    });
});

clearCompletedBtn.addEventListener('click', clearCompleted);

clearStorageBtn.addEventListener('click', function () {
    if (confirm('Are you sure you want to clear all data?')) {
        localStorage.removeItem(STORAGE_KEY);
        todos = [];
        renderTodos();
        updateStorageDisplay();
    }
});


// ============================================
// INITIALIZE
// ============================================
function init() {
    loadTodos();
    renderTodos();
    updateStorageDisplay();
}

init();

console.log('=== Solution Loaded ===');
