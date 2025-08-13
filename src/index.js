import './styles/style.css';

import { createProject, displayProjects, defaultProject } from './modules/project.js';
import { newTodo, displayTodos, markComplete, deleteTodo, sortTodos, moveTodoToProject } from './modules/todoManager.js';

console.log('Todo List App initialized!');
console.log('DOM already loaded successfully');

console.log('\n=== TESTING COMPLETE TODO SYSTEM ===');

newTodo(defaultProject.id, 'Buy groceries', 'milk, bread, eggs', new Date('2025-08-15'), 'medium', 'incomplete');
newTodo(defaultProject.id, 'Read book', 'finish chapter 5', new Date('2025-08-14'), 'low', 'incomplete');
newTodo(defaultProject.id, 'Exercise', 'go for a run', new Date('2025-08-13'), 'high', 'completed');

const workProject = createProject("Work Tasks");
newTodo(workProject.id, 'Finish report', 'Q3 analysis due tomorrow', new Date('2025-08-16'), 'high', 'incomplete');
newTodo(workProject.id, 'Team meeting', 'weekly standup', new Date('2025-08-14'), 'medium', 'incomplete');

console.log('\n--- ALL PROJECTS ---');
displayProjects();

console.log('\n--- TODOS BY PROJECT ---');
displayTodos(defaultProject.id);
displayTodos(workProject.id);

console.log('\n--- TESTING OPERATIONS ---');
markComplete(defaultProject.id, 'Buy groceries');
displayTodos(defaultProject.id);

console.log('\n--- SORTED BY PRIORITY (HIGH TO LOW) ---');
const sortedTodos = sortTodos(workProject.id, 'priority', 'desc');
console.log(sortedTodos);

console.log('\n--- MOVING TODO BETWEEN PROJECTS ---');
moveTodoToProject('Read book', defaultProject.id, workProject.id);
displayTodos(defaultProject.id);
displayTodos(workProject.id);

console.log('\n=== ALL TESTS COMPLETE! ===');