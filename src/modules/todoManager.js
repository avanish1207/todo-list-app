import { findProject } from './project.js';

export function newTodo(projectId, title, description, dueDate, priority, status) {
    const project = findProject(projectId);
    if (!project) {
        console.log("Project not found");
        return;
    }
    
    const todo = {
        title,
        description,
        dueDate,
        priority,
        status,
        id: crypto.randomUUID()
    };
    
    project.todos.push(todo);
    return todo;
}

export function deleteTodo(projectId, todoTitle) {
    const project = findProject(projectId);
    if (!project) {
        console.log("Project not found");
        return false;
    }
    
    const todoIndex = project.todos.findIndex(todo => todo.title === todoTitle);
    if (todoIndex !== -1) {
        project.todos.splice(todoIndex, 1);
        console.log(`Deleted "${todoTitle}" from project "${project.name}"`);
        return true;
    }
    
    console.log("Task doesn't exist");
    return false;
}

export function sortTodos(projectId, sortBy, order = 'asc') {
    const project = findProject(projectId);
    if (!project) {
        console.log("Project not found");
        return [];
    }

    const priorityOrder = { 'high': 3, 'medium': 2, 'low': 1 };
    const statusOrder = { 'incomplete': 1, 'completed': 2 };
    
    switch(sortBy) {
        case 'dueDate':
            return [...project.todos].sort((a, b) => {
                const dateA = new Date(a.dueDate);
                const dateB = new Date(b.dueDate);
                return order === 'asc' ? dateA - dateB : dateB - dateA;
            });
        
        case 'priority':
            return [...project.todos].sort((a, b) => {
                const priorityA = priorityOrder[a.priority];
                const priorityB = priorityOrder[b.priority];
                return order === 'asc' ? priorityA - priorityB : priorityB - priorityA;
            });
        
        case 'status':
            return [...project.todos].sort((a, b) => {
                const statusA = statusOrder[a.status];
                const statusB = statusOrder[b.status];
                return order === 'asc' ? statusA - statusB : statusB - statusA;
            });
        
        case 'title':
            return [...project.todos].sort((a, b) => {
                return order === 'asc' 
                    ? a.title.localeCompare(b.title)
                    : b.title.localeCompare(a.title);
            });
        
        default:
            return [...project.todos];
    }
}
