document.addEventListener('DOMContentLoaded', function() {
    const taskForm = document.getElementById('taskForm');
    const tasksContainer = document.getElementById('tasksContainer');
    let taskIdCounter = 0;

    taskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const titleInput = document.getElementById('taskTitle');
        const descriptionInput = document.getElementById('taskDescription');
        
        if (!titleInput.value.trim()) {
            alert('Пожалуйста, введите название задачи');
            titleInput.focus();
            return;
        }
        
        addTask(titleInput.value, descriptionInput.value);
        
        taskForm.reset();
        titleInput.focus();
    });

    function addTask(title, description) {
        taskIdCounter++;
        const taskId = `task-${taskIdCounter}`;
        
        const taskCard = document.createElement('div');
        taskCard.className = 'task-card';
        taskCard.id = taskId;
        
        taskCard.innerHTML = `
            <div class="task-header">
                <h3 class="task-title">${escapeHtml(title)}</h3>
                <button class="btn btn-danger" onclick="deleteTask('${taskId}')">Удалить</button>
            </div>
            ${description ? `<p class="task-description">${escapeHtml(description)}</p>` : ''}
        `;
        
        tasksContainer.appendChild(taskCard);
    }

    window.deleteTask = function(taskId) {
        const taskElement = document.getElementById(taskId);
        if (taskElement) {
            taskElement.remove();
        }
    };

    function escapeHtml(unsafe) {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
});