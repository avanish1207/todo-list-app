export let projects = [];

export const defaultProject = {
    name: "My Tasks",
    id: crypto.randomUUID(),
    todos: []
};

projects.push(defaultProject);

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

export function displayProjects() {
    console.log("--- All Projects ---");
    projects.forEach(project => {
        console.log(`${project.name} (${project.todos.length} todos)`);
    });
}
