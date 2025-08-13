import './styles/style.css';

import { createProject, displayProjects, defaultProject } from './modules/project.js';
import { newTodo, displayTodos, markComplete, deleteTodo, sortTodos, moveTodoToProject } from './modules/todoManager.js';
import { displayDefaultProject, displayProjectTasks } from './modules/domController.js';

displayDefaultProject();