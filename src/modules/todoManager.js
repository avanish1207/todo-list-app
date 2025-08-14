import { findProject } from './project.js';

// Create new task
export function createTask(projectId, taskData) {
    const project = findProject(projectId);
    if (!project) {
        console.error('Project not found');
        return null;
    }
    
    const task = {
        id: generateId(),
        title: taskData.title.trim(),
        description: taskData.description.trim(),
        dueDate: taskData.dueDate,
        priority: taskData.priority,
        status: taskData.status,
        createdAt: new Date().toISOString()
    };
    
    project.todos.push(task);
    return task;
}

// Delete task
export function deleteTask(projectId, taskId) {
    const project = findProject(projectId);
    if (!project) {
        return false;
    }
    
    const taskIndex = project.todos.findIndex(task => task.id === taskId);
    if (taskIndex !== -1) {
        project.todos.splice(taskIndex, 1);
        return true;
    }
    return false;
}

// Move task between projects
export function moveTask(fromProjectId, toProjectId, taskId) {
    const fromProject = findProject(fromProjectId);
    const toProject = findProject(toProjectId);
    
    if (!fromProject || !toProject) {
        return false;
    }
    
    const taskIndex = fromProject.todos.findIndex(task => task.id === taskId);
    if (taskIndex === -1) {
        return false;
    }
    
    // Remove task from source project
    const [task] = fromProject.todos.splice(taskIndex, 1);
    
    // Add task to target project
    toProject.todos.push(task);
    
    return true;
}

// Sort tasks
export function sortTasks(projectId, sortBy, order = 'asc') {
    const project = findProject(projectId);
    if (!project) {
        return [];
    }
    
    const tasks = [...project.todos];
    const priorityOrder = { 'high': 3, 'medium': 2, 'low': 1 };
    const statusOrder = { 'incomplete': 1, 'completed': 2 };
    
    switch(sortBy) {
        case 'title':
            return tasks.sort((a, b) => {
                return order === 'asc' 
                    ? a.title.localeCompare(b.title)
                    : b.title.localeCompare(a.title);
            });
            
        case 'dueDate':
            return tasks.sort((a, b) => {
                const dateA = new Date(a.dueDate);
                const dateB = new Date(b.dueDate);
                return order === 'asc' ? dateA - dateB : dateB - dateA;
            });
            
        case 'priority':
            return tasks.sort((a, b) => {
                const priorityA = priorityOrder[a.priority];
                const priorityB = priorityOrder[b.priority];
                return order === 'asc' ? priorityB - priorityA : priorityA - priorityB;
            });
            
        case 'status':
            return tasks.sort((a, b) => {
                const statusA = statusOrder[a.status];
                const statusB = statusOrder[b.status];
                return order === 'asc' ? statusA - statusB : statusB - statusA;
            });
            
        default:
            return tasks;
    }
}

// Utility function to generate unique IDs
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}
