export function createTodo(title, description, dueDate, priority, status) {
    return {
        title: title,
        description: description,
        dueDate: dueDate,
        priority: priority,
        status: status
    };
}
