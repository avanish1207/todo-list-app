import { defaultProject, createProject, projects } from './project.js';
import { newTodo, deleteTodo, sortTodos } from './todoManager.js';

let currentProject = defaultProject;

// Initialize the app
export function initializeApp() {
    setupProjectCreation();
    displayProject(defaultProject);
    setupDefaultProjectClick();
}

// Set up default project click handler
function setupDefaultProjectClick() {
    const defaultProjDiv = document.querySelector('.defaultProj');
    defaultProjDiv.addEventListener('click', () => {
        displayProject(defaultProject);
    });
}

// Set up project creation functionality
function setupProjectCreation() {
    const addProjectBtn = document.getElementById('add-project');
    const newProjDialog = document.getElementById('newProj');
    const newProjCancelBtn = document.getElementById('newProjCancel');
    const newProjBtn = document.getElementById('newProjBtn');

    addProjectBtn.addEventListener('click', () => {
        newProjDialog.showModal();
    });

    newProjCancelBtn.addEventListener('click', () => {
        newProjDialog.close();
    });

    newProjBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const name = document.getElementById('projName').value.trim();
        
        if (name) {
            const newProject = createProject(name);
            addProjectToSidebar(newProject);
            displayProject(newProject);
            
            newProjDialog.close();
            document.querySelector('#newProj form').reset();
        }
    });
}

// Add new project to sidebar
function addProjectToSidebar(project) {
    const projectList = document.querySelector('.project-list');
    const projectDiv = document.createElement('div');
    projectDiv.classList.add('project-item');
    projectDiv.textContent = project.name;
    
    projectDiv.addEventListener('click', () => {
        displayProject(project);
    });
    
    projectList.appendChild(projectDiv);
}

// Main function to display a project
export function displayProject(project) {
    currentProject = project;
    clearContent();
    setupRightPanel(project);
    renderTodos(project);
}

// Clear all content areas
function clearContent() {
    document.getElementById('left').innerHTML = '';
    document.getElementById('right').innerHTML = '';
}

// Set up the right panel with controls
function setupRightPanel(project) {
    const right = document.getElementById('right');
    
    // Project heading
    const heading = document.createElement('div');
    heading.classList.add('actions-heading');
    heading.textContent = `Actions for ${project.name}`;
    right.appendChild(heading);
    
    // Add task button
    const addTaskBtn = document.createElement('button');
    addTaskBtn.textContent = 'Add New Task';
    addTaskBtn.addEventListener('click', () => openTodoDialog());
    right.appendChild(addTaskBtn);
    
    // Sort dropdown
    createSortDropdown(project);
    
    // Set up todo dialog for this project
    setupTodoDialog(project);
}

// Create sorting dropdown
function createSortDropdown(project) {
    const right = document.getElementById('right');
    const sortContainer = document.createElement('div');
    sortContainer.classList.add('sort-container');
    
    const sortDropdown = document.createElement('select');
    sortDropdown.innerHTML = `
        <option value="">Sort by...</option>
        <option value="title">Name</option>
        <option value="dueDate">Date</option>
        <option value="priority">Priority</option>
        <option value="status">Status</option>
    `;
    
    sortDropdown.addEventListener('change', (e) => {
        const sortBy = e.target.value;
        if (sortBy === '') {
            renderTodos(project);
        } else {
            const sortedTodos = sortTodos(project.id, sortBy, 'asc');
            renderSortedTodos(project, sortedTodos);
        }
    });
    
    sortContainer.appendChild(sortDropdown);
    right.appendChild(sortContainer);
}

// Open todo dialog
function openTodoDialog() {
    const dialog = document.getElementById('todoDialog');
    dialog.showModal();
}

// Set up todo dialog functionality
function setupTodoDialog(project) {
    const dialog = document.getElementById('todoDialog');
    const cancelBtn = document.getElementById('cancelBtn');
    const newButton = document.getElementById('newButton');
    const form = dialog.querySelector('form');
    
    // Remove existing listeners to prevent duplicates
    const newCancelBtn = cancelBtn.cloneNode(true);
    const newSubmitBtn = newButton.cloneNode(true);
    cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);
    newButton.parentNode.replaceChild(newSubmitBtn, newButton);
    
    // Add fresh event listeners
    newCancelBtn.addEventListener('click', () => {
        dialog.close();
        form.reset();
    });
    
    newSubmitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('title').value.trim();
        const description = document.getElementById('description').value.trim();
        const dueDate = document.getElementById('dueDate').value;
        const priority = document.getElementById('priority').value;
        const status = document.getElementById('status').value;
        
        if (title && dueDate && priority && status) {
            newTodo(project.id, title, description, dueDate, priority, status);
            dialog.close();
            form.reset();
            renderTodos(project);
        }
    });
}

// Render todos for current project
function renderTodos(project) {
    const left = document.getElementById('left');
    left.innerHTML = '';
    
    if (project.todos.length === 0) {
        left.innerHTML = '<p>No tasks yet. Add your first task!</p>';
        return;
    }
    
    project.todos.forEach(todo => {
        const todoElement = createTodoElement(todo, project);
        left.appendChild(todoElement);
    });
}

// Render sorted todos
function renderSortedTodos(project, sortedTodos) {
    const left = document.getElementById('left');
    left.innerHTML = '';
    
    if (sortedTodos.length === 0) {
        left.innerHTML = '<p>No tasks yet. Add your first task!</p>';
        return;
    }
    
    sortedTodos.forEach(todo => {
        const todoElement = createTodoElement(todo, project);
        left.appendChild(todoElement);
    });
}

// Create individual todo element
function createTodoElement(todo, project) {
    const todoDiv = document.createElement('div');
    todoDiv.classList.add('todo-item', `priority-${todo.priority}`);
    
    todoDiv.innerHTML = `
        <h3>${todo.title}</h3>
        <p>Due: ${todo.dueDate}</p>
        <span class="priority">Priority: ${todo.priority}</span>
        <span class="status">${todo.status}</span>
        <button class="delete-btn">Delete</button>
    `;
    
    const deleteBtn = todoDiv.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        if (deleteTodo(project.id, todo.title)) {
            renderTodos(project);
        }
    });
    
    return todoDiv;
}
