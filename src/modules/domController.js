import { projects, defaultProject, createProject, deleteProject, getOtherProjects } from './project.js';
import { createTask, deleteTask, moveTask, sortTasks } from './todoManager.js';

let currentProject = defaultProject;

// Initialize the application
export function initApp() {
    setupEventListeners();
    renderProjects();
    selectProject(defaultProject);
}

// Set up all event listeners
function setupEventListeners() {
    // Project creation
    const addProjectBtn = document.getElementById('add-project-btn');
    const projectDialog = document.getElementById('project-dialog');
    const projectForm = projectDialog.querySelector('form');
    
    addProjectBtn.addEventListener('click', () => {
        projectDialog.showModal();
    });
    
    projectForm.addEventListener('submit', handleProjectSubmit);
    
    // Task creation
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskDialog = document.getElementById('task-dialog');
    const taskForm = taskDialog.querySelector('form');
    
    addTaskBtn.addEventListener('click', () => {
        taskDialog.showModal();
    });
    
    taskForm.addEventListener('submit', handleTaskSubmit);
    
    // Task moving
    const moveTaskDialog = document.getElementById('move-task-dialog');
    const moveTaskForm = moveTaskDialog.querySelector('form');
    moveTaskForm.addEventListener('submit', handleMoveTaskSubmit);
    
    // Sorting
    const sortSelect = document.getElementById('sort-select');
    sortSelect.addEventListener('change', handleSort);
    
    // Cancel buttons
    document.querySelectorAll('.cancel-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const dialog = e.target.closest('.dialog');
            dialog.close();
            dialog.querySelector('form').reset();
        });
    });
}

// Handle project form submission
function handleProjectSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('project-name-input') || document.getElementById('project-name-input').value;
    
    if (name.trim()) {
        const project = createProject(name);
        renderProjects();
        selectProject(project);
        
        e.target.closest('.dialog').close();
        e.target.reset();
    }
}

// Handle task form submission
function handleTaskSubmit(e) {
    e.preventDefault();
    const form = e.target;
    
    const taskData = {
        title: document.getElementById('task-title-input').value,
        description: document.getElementById('task-description-input').value,
        dueDate: document.getElementById('task-date-input').value,
        priority: document.getElementById('task-priority-input').value,
        status: document.getElementById('task-status-input').value
    };
    
    if (taskData.title.trim() && taskData.dueDate) {
        createTask(currentProject.id, taskData);
        renderTasks();
        
        form.closest('.dialog').close();
        form.reset();
    }
}

// Handle move task form submission
function handleMoveTaskSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const targetProjectId = document.getElementById('target-project-select').value;
    const taskId = form.dataset.taskId;
    
    if (targetProjectId && taskId) {
        moveTask(currentProject.id, targetProjectId, taskId);
        renderTasks();
        
        form.closest('.dialog').close();
    }
}

// Handle sorting
function handleSort(e) {
    const sortBy = e.target.value;
    if (sortBy) {
        const sortedTasks = sortTasks(currentProject.id, sortBy);
        renderTasks(sortedTasks);
    } else {
        renderTasks();
    }
}

// Render projects in sidebar
function renderProjects() {
    const projectList = document.querySelector('.project-list');
    projectList.innerHTML = '';
    
    projects.forEach(project => {
        const projectElement = document.createElement('div');
        projectElement.className = 'project-item';
        projectElement.dataset.projectId = project.id;
        
        if (project.id === currentProject.id) {
            projectElement.classList.add('active');
        }
        
        projectElement.innerHTML = `
            <span class="project-name">${getProjectIcon(project)} ${project.name}</span>
            ${project.id !== 'default' ? `
                <div class="project-actions">
                    <button class="delete-project-btn" data-project-id="${project.id}">×</button>
                </div>
            ` : ''}
        `;
        
        // Project click handler
        projectElement.addEventListener('click', (e) => {
            if (!e.target.classList.contains('delete-project-btn')) {
                selectProject(project);
            }
        });
        
        // Delete project handler
        const deleteBtn = projectElement.querySelector('.delete-project-btn');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                handleDeleteProject(project.id);
            });
        }
        
        projectList.appendChild(projectElement);
    });
}

// Select and display a project
function selectProject(project) {
    currentProject = project;
    
    // Update active state in sidebar
    document.querySelectorAll('.project-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-project-id="${project.id}"]`).classList.add('active');
    
    // Update project title
    document.getElementById('project-title').textContent = project.name;
    
    // Reset sort dropdown
    document.getElementById('sort-select').value = '';
    
    // Render tasks
    renderTasks();
}

// Handle project deletion
function handleDeleteProject(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;
    
    const confirmMessage = `Are you sure you want to delete "${project.name}"?\n\nThis will permanently delete all ${project.todos.length} tasks in this project.`;
    
    if (confirm(confirmMessage)) {
        if (deleteProject(projectId)) {
            // If we're deleting the current project, switch to default
            if (currentProject.id === projectId) {
                selectProject(defaultProject);
            }
            renderProjects();
        }
    }
}

// Render tasks
function renderTasks(tasks = null) {
    const container = document.getElementById('task-container');
    const tasksToRender = tasks || currentProject.todos;
    
    if (tasksToRender.length === 0) {
        container.innerHTML = '<p class="empty-state">No tasks yet. Add your first task to get started!</p>';
        return;
    }
    
    container.innerHTML = '';
    
    tasksToRender.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.className = `task-item priority-${task.priority}`;
        
        taskElement.innerHTML = `
            <div class="task-header">
                <h3 class="task-title">${task.title}</h3>
                <span class="task-status ${task.status}">${task.status}</span>
            </div>
            
            ${task.description ? `<p class="task-description">${task.description}</p>` : ''}
            
            <div class="task-meta">
                <div class="task-date">
                    📅 ${formatDate(task.dueDate)}
                </div>
                <span class="task-priority ${task.priority}">${task.priority}</span>
            </div>
            
            <div class="task-actions">
                <button class="task-action-btn move-task-btn" data-task-id="${task.id}">
                    Move
                </button>
                <button class="task-action-btn delete-task-btn" data-task-id="${task.id}">
                    Delete
                </button>
            </div>
        `;
        
        // Task action handlers
        const moveBtn = taskElement.querySelector('.move-task-btn');
        const deleteBtn = taskElement.querySelector('.delete-task-btn');
        
        moveBtn.addEventListener('click', () => handleMoveTask(task));
        deleteBtn.addEventListener('click', () => handleDeleteTask(task.id));
        
        container.appendChild(taskElement);
    });
}

// Handle move task
function handleMoveTask(task) {
    const dialog = document.getElementById('move-task-dialog');
    const form = dialog.querySelector('form');
    const select = document.getElementById('target-project-select');
    const info = document.getElementById('move-task-info');
    
    // Update dialog content
    info.textContent = `Move "${task.title}" to:`;
    form.dataset.taskId = task.id;
    
    // Populate project options
    select.innerHTML = '';
    getOtherProjects(currentProject.id).forEach(project => {
        const option = document.createElement('option');
        option.value = project.id;
        option.textContent = project.name;
        select.appendChild(option);
    });
    
    if (select.children.length > 0) {
        dialog.showModal();
    } else {
        alert('No other projects available. Create a new project first.');
    }
}

// Handle delete task
function handleDeleteTask(taskId) {
    if (confirm('Are you sure you want to delete this task?')) {
        if (deleteTask(currentProject.id, taskId)) {
            renderTasks();
        }
    }
}

// Utility functions
function getProjectIcon(project) {
    return project.id === 'default' ? '📝' : '📁';
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
}
