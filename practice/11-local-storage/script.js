/*
================================================
PRACTICE 11: LOCAL STORAGE - TODO APP
================================================

Build a fully functional Todo app that saves to localStorage!

LocalStorage API:
- localStorage.setItem('key', 'value') - Save data
- localStorage.getItem('key')          - Get data
- localStorage.removeItem('key')       - Remove data
- localStorage.clear()                 - Clear all data

IMPORTANT: localStorage only stores strings!
For objects/arrays:
- Save: localStorage.setItem('key', JSON.stringify(data))
- Load: JSON.parse(localStorage.getItem('key'))
*/

// ============================================
// STORAGE KEY
// ============================================
const STORAGE_KEY = 'todos';


// ============================================
// TODO DATA
// ============================================
// This will hold all our todos in memory
let todos = [];


// ============================================
// DOM ELEMENTS
// ============================================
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
/*
TODO: Load todos from localStorage when page loads

1. Get the data from localStorage using the STORAGE_KEY
2. If data exists, parse it with JSON.parse()
3. If no data, use empty array
4. Store in the 'todos' variable
*/

function loadTodos() {
    // TODO: Implement this function
    // const stored = localStorage.getItem(STORAGE_KEY);
    // if (stored) {
    //     todos = JSON.parse(stored);
    // } else {
    //     todos = [];
    // }

    // Shorter version:
    // todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    console.log('TODO: Implement loadTodos()');
    todos = []; // Remove this line when you implement
}


// ============================================
// EXERCISE 2: SAVE TODOS TO LOCALSTORAGE
// ============================================
/*
TODO: Save todos to localStorage

1. Convert todos array to string using JSON.stringify()
2. Save to localStorage using the STORAGE_KEY
3. Update the storage display
*/

function saveTodos() {
    // TODO: Implement this function
    // localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));

    console.log('TODO: Implement saveTodos()');

    // Always update the display
    updateStorageDisplay();
}


// ============================================
// EXERCISE 3: ADD NEW TODO
// ============================================
/*
TODO: Add a new todo

1. Create a todo object with:
   - id: unique identifier (Date.now())
   - text: the todo text
   - completed: false
2. Add to the todos array
3. Save to localStorage
4. Re-render the list
*/

function addTodo(text) {
    // TODO: Implement this function
    // const newTodo = {
    //     id: Date.now(),
    //     text: text,
    //     completed: false
    // };
    // todos.push(newTodo);
    // saveTodos();
    // renderTodos();

    console.log('TODO: Implement addTodo()');
}


// ============================================
// EXERCISE 4: TOGGLE TODO COMPLETED
// ============================================
/*
TODO: Toggle the completed status of a todo

1. Find the todo by id
2. Toggle its completed property
3. Save to localStorage
4. Re-render the list
*/

function toggleTodo(id) {
    // TODO: Implement this function
    // const todo = todos.find(t => t.id === id);
    // if (todo) {
    //     todo.completed = !todo.completed;
    //     saveTodos();
    //     renderTodos();
    // }

    console.log('TODO: Implement toggleTodo()');
}


// ============================================
// EXERCISE 5: DELETE TODO
// ============================================
/*
TODO: Delete a todo by id

1. Filter out the todo with matching id
2. Save to localStorage
3. Re-render the list
*/

function deleteTodo(id) {
    // TODO: Implement this function
    // todos = todos.filter(t => t.id !== id);
    // saveTodos();
    // renderTodos();

    console.log('TODO: Implement deleteTodo()');
}


// ============================================
// EXERCISE 6: CLEAR COMPLETED TODOS
// ============================================
/*
TODO: Remove all completed todos

1. Filter to keep only incomplete todos
2. Save to localStorage
3. Re-render the list
*/

function clearCompleted() {
    // TODO: Implement this function
    // todos = todos.filter(t => !t.completed);
    // saveTodos();
    // renderTodos();

    console.log('TODO: Implement clearCompleted()');
}


// ============================================
// RENDER FUNCTIONS (PROVIDED)
// ============================================

function renderTodos() {
    // Get filtered todos based on current filter
    let filteredTodos = todos;

    if (currentFilter === 'active') {
        filteredTodos = todos.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTodos = todos.filter(t => t.completed);
    }

    // Clear the list
    todoList.innerHTML = '';

    // Show empty state if no todos
    if (filteredTodos.length === 0) {
        todoList.innerHTML = `
            <li class="empty-state">
                <span>📝</span>
                ${todos.length === 0 ? 'No todos yet. Add one above!' : 'No todos match this filter.'}
            </li>
        `;
    } else {
        // Render each todo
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

    // Update items left count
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

// Helper to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}


// ============================================
// EVENT LISTENERS
// ============================================

// Form submit - add new todo
todoForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (text) {
        addTodo(text);
        todoInput.value = '';
    }
});

// Click on todo list (event delegation)
todoList.addEventListener('click', function (e) {
    // Toggle completed
    if (e.target.classList.contains('todo-checkbox')) {
        const id = parseInt(e.target.dataset.id);
        toggleTodo(id);
    }

    // Delete todo
    if (e.target.classList.contains('delete-btn')) {
        const id = parseInt(e.target.dataset.id);
        deleteTodo(id);
    }
});

// Filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentFilter = this.dataset.filter;
        renderTodos();
    });
});

// Clear completed
clearCompletedBtn.addEventListener('click', clearCompleted);

// Clear all storage
clearStorageBtn.addEventListener('click', function () {
    if (confirm('Are you sure you want to clear all data?')) {
        localStorage.removeItem(STORAGE_KEY);
        todos = [];
        renderTodos();
        updateStorageDisplay();
    }
});


// ============================================
// INITIALIZE APP
// ============================================
function init() {
    loadTodos();
    renderTodos();
    updateStorageDisplay();
}

// Run when page loads
init();

console.log('=== LocalStorage Todo App Loaded ===');
console.log('Complete the TODO functions in script.js');
