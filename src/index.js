import './styles/style.css';

import { createProject, displayProjects, defaultProject } from './modules/project.js';
import { createTodo } from './modules/todo.js';

console.log('Todo List App initialized!');
console.log('DOM already loaded successfully');

console.log('Default project:', defaultProject);
const workProject = createProject("Work Tasks");
console.log('Created work project:', workProject);
displayProjects();

const testTodo = createTodo('Test task', 'This is a test', new Date(), 'high', 'incomplete');
console.log('Created todo:', testTodo);

defaultProject.todos.push(testTodo);
console.log(defaultProject);