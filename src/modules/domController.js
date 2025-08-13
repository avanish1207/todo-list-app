import { defaultProject, createProject, projects, displayProjects } from './project.js';
import { newTodo, displayTodos, markComplete } from './todoManager.js';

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
        //continue from here
        newTodo(project.id, title, description, dueDate, priority, status);
        dialog.close();
        document.querySelector('form').reset();
    });
}