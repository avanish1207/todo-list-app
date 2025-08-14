// Array to store all projects
export let projects = [];

// Create default project
const defaultProject = {
    name: 'My Tasks',
    id: 'default-project',
    todos: []
};
projects.push(defaultProject);

export { defaultProject };

export function createProject(name) {
    const newProject = {
        name: name,
        id: crypto.randomUUID(),
        todos: []
    };
    projects.push(newProject);
    return newProject;
}

export function findProject(projectId) {
    return projects.find(project => project.id === projectId);
}

export function deleteProject(projectId) {
    const projectIndex = projects.findIndex(project => project.id === projectId);
    if (projectIndex !== -1) {
        projects.splice(projectIndex, 1);
        return true;
    }
    return false;
}
