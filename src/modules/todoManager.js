// modules/todoManager.js
import { createTodo } from './todo.js';
import { findProject } from './project.js';

// Add new todo to a specific project
export function newTodo(projectId, title, description, dueDate, priority, status) {
    const project = findProject(projectId);
    if (!project) {
        console.log("Project not found");
        return;
    }
    
    const myTodo = createTodo(title, description, dueDate, priority, status);
    project.todos.push(myTodo);
    console.log(`Added "${title}" to project "${project.name}"`);
}

// Display all todos in a specific project
export function displayTodos(projectId) {
    const project = findProject(projectId);
    if (!project) {
        console.log("Project not found");
        return;
    }
    
    console.log(`--- Todos in "${project.name}" ---`);
    project.todos.forEach(todo => {
        console.log(`${todo.title}: ${todo.status} (${todo.priority} priority)`);
    });
}

// Mark todo as complete
export function markComplete(projectId, title) {
    const project = findProject(projectId);
    if (!project) {
        console.log("Project not found");
        return;
    }
    
    let exist = false;
    let done = false;
    
    for (let task of project.todos) {
        if (task.title === title && task.status === 'incomplete') {
            task.status = 'completed';
            exist = true;
            done = true;
            console.log(`Marked "${title}" as completed`);
            break;
        } else if (task.title === title && task.status === 'completed') {
            exist = true;
        }
    }
    
    if (!exist) {
        console.log("Task doesn't exist");
    } else if (!done) {
        console.log("Already completed");
    }
}

// Delete todo from project
export function deleteTodo(projectId, name) {
    const project = findProject(projectId);
    if (!project) {
        console.log("Project not found");
        return;
    }
    
    let exist = false;
    for (let i = 0; i < project.todos.length; i++) {
        if (project.todos[i].title === name) {
            project.todos.splice(i, 1);
            exist = true;
            console.log(`Deleted "${name}" from project "${project.name}"`);
            break;
        }
    }
    if (!exist) console.log("Task doesn't exist");
}

// Filter incomplete todos
export function filterIncomplete(projectId) {
    const project = findProject(projectId);
    if (!project) {
        console.log("Project not found");
        return;
    }
    
    let incompleteTodos = project.todos.filter(task => task.status === 'incomplete');
    console.log(`--- Incomplete todos in "${project.name}" ---`);
    return incompleteTodos;
}

// Sorting functions
export function sortTodos(projectId, sortBy, order = 'asc') {
    const project = findProject(projectId);
    if (!project) {
        console.log("Project not found");
        return;
    }

    const priorityOrder = { 'high': 3, 'medium': 2, 'low': 1 };
    const statusOrder = { 'incomplete': 1, 'completed': 2 };
    
    switch(sortBy) {
        case 'dueDate':     // ← Change from 'date' to 'dueDate'
            return order === 'asc'
                ? project.todos.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                : project.todos.sort((a, b) => new Date(b.dueDate) - new Date(a.dueDate));
        
        case 'priority':
            return order === 'desc'
                ? project.todos.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
                : project.todos.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
        
        case 'status':
            return order === 'asc'
                ? project.todos.sort((a, b) => statusOrder[a.status] - statusOrder[b.status])
                : project.todos.sort((a, b) => statusOrder[b.status] - statusOrder[a.status]);
        
        case 'title':
            return order === 'asc'
                ? project.todos.sort((a, b) => a.title.localeCompare(b.title))
                : project.todos.sort((a, b) => b.title.localeCompare(a.title));
        
        default:
            console.log(`Unknown sort option: ${sortBy}`);
            return project.todos;
    }
}


// Move todo between projects
export function moveTodoToProject(todoTitle, fromProjectId, toProjectId) {
    const fromProject = findProject(fromProjectId);
    const toProject = findProject(toProjectId);
    
    if (!fromProject || !toProject) {
        console.log("Project not found");
        return;
    }
    
    const todoIndex = fromProject.todos.findIndex(todo => todo.title === todoTitle);
    if (todoIndex === -1) {
        console.log("Todo not found");
        return;
    }
    
    const todoToMove = fromProject.todos.splice(todoIndex, 1)[0];
    toProject.todos.push(todoToMove);
    console.log(`Moved "${todoTitle}" from "${fromProject.name}" to "${toProject.name}"`);
}
