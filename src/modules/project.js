// Global projects array
export let projects = [];

// Default project
const defaultProject = {
    id: 'default',
    name: 'My Tasks',
    todos: []
};

projects.push(defaultProject);
export { defaultProject };

// Create new project
export function createProject(name) {
    const project = {
        id: generateId(),
        name: name.trim(),
        todos: []
    };
    
    projects.push(project);
    return project;
}

// Find project by ID
export function findProject(projectId) {
    return projects.find(project => project.id === projectId);
}

// Delete project
export function deleteProject(projectId) {
    if (projectId === 'default') {
        return false; // Cannot delete default project
    }
    
    const index = projects.findIndex(project => project.id === projectId);
    if (index !== -1) {
        projects.splice(index, 1);
        return true;
    }
    return false;
}

// Get all projects except current one (for moving tasks)
export function getOtherProjects(currentProjectId) {
    return projects.filter(project => project.id !== currentProjectId);
}

// Utility function to generate unique IDs
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}
