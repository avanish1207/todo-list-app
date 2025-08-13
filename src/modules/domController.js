import { defaultProject, createProject, projects, displayProjects } from './project.js';
import { newTodo, displayTodos, markComplete, deleteTodo } from './todoManager.js';

export function displayDefaultProject(){
    const projectList=document.querySelector('.project-list');
    const defaultProj=document.createElement('div');
    defaultProj.classList.add('defaultProj');
    defaultProj.textContent=defaultProject.name;
    projectList.appendChild(defaultProj);
    defaultProj.addEventListener("click", ()=> {
        displayProjectTasks(defaultProject);
    });
}

export function displayProjectTasks(project){
    const right=document.getElementById('right');
    right.innerHTML='';
    const actionsHeading=document.createElement('div');
    actionsHeading.classList.add('actionsHeading');
    actionsHeading.textContent=`Actions for Project ${project.name}`;
    right.appendChild(actionsHeading);
    const openDialogBtn=document.createElement('button');
    openDialogBtn.classList.add('openDialogBtn');
    openDialogBtn.textContent='Add new task';
    right.appendChild(openDialogBtn);
    const dialog = document.getElementById('todoDialog');
    const cancelBtn = document.getElementById('cancelBtn');
    const newButton = document.getElementById('newButton');
    openDialogBtn.addEventListener("click", ()=>{
        dialog.showModal();
    })
    cancelBtn.addEventListener("click", ()=>{
        dialog.close();
    })
    newButton.addEventListener("click", (e)=>{
        e.preventDefault();
        const title = document.getElementById('title').value;
        const description = document.getElementById('description').value;
        const dueDate = document.getElementById('dueDate').value;
        const priority = document.getElementById('priority').value;
        const status = document.getElementById('status').value;
        newTodo(project.id, title, description, dueDate, priority, status);
        dialog.close();
        document.querySelector('form').reset();
        displayTodos(defaultProject.id);//console output test
        renderTodoList(project);
    });
}

function renderTodoList(project){
    const leftContainer=document.getElementById('left');
    leftContainer.innerHTML='';

    const todoListContainer=document.createElement('div');
    todoListContainer.classList.add('todo-list');
    project.todos.forEach(todo => {
        const todoItem=createTodoElement(todo, project);
        todoListContainer.appendChild(todoItem);//creating HTML for multiple tasks
    });
    leftContainer.appendChild(todoListContainer);
}

function createTodoElement(todo, project) {//creating HTML for one task
    const todoDiv = document.createElement('div');
    todoDiv.classList.add('todo-item');
    
    // Add priority class for styling
    todoDiv.classList.add(`priority-${todo.priority}`);
    
    // Basic structure - (i might modify later)
    todoDiv.innerHTML = `
        <h3>${todo.title}</h3>
        <p>Due: ${todo.dueDate}</p>
        <span class="priority">Priority: ${todo.priority}</span>
        <span class="status">${todo.status}</span>
        <button class="delete-todo-btn">Delete</button>
    `;
    const deleteButton=todoDiv.querySelector('.delete-todo-btn');
    deleteButton.addEventListener("click", ()=>{
        deleteTodo(project.id, todo.title);
        renderTodoList(project);
    })
    return todoDiv;
}