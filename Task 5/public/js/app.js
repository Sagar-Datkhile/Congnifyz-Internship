// ==================== API BASE URL ====================
const API_URL = '/api/tasks';

// ==================== DOM ELEMENTS ====================
const taskForm = document.getElementById('taskForm');
const taskTitle = document.getElementById('taskTitle');
const taskDescription = document.getElementById('taskDescription');
const taskPriority = document.getElementById('taskPriority');

const tasksContainer = document.getElementById('tasksContainer');
const loadingState = document.getElementById('loadingState');
const emptyState = document.getElementById('emptyState');

const totalTasksEl = document.getElementById('totalTasks');
const pendingTasksEl = document.getElementById('pendingTasks');
const completedTasksEl = document.getElementById('completedTasks');

const editModal = document.getElementById('editModal');
const editForm = document.getElementById('editForm');
const editTaskId = document.getElementById('editTaskId');
const editTaskTitle = document.getElementById('editTaskTitle');
const editTaskDescription = document.getElementById('editTaskDescription');
const editTaskPriority = document.getElementById('editTaskPriority');
const editTaskStatus = document.getElementById('editTaskStatus');
const closeModalBtn = document.getElementById('closeModal');
const cancelEditBtn = document.getElementById('cancelEdit');

// ==================== STATE ====================
let tasks = [];

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    fetchTasks();
    setupEventListeners();
});

// ==================== EVENT LISTENERS ====================
function setupEventListeners() {
    taskForm.addEventListener('submit', handleCreateTask);
    editForm.addEventListener('submit', handleUpdateTask);
    closeModalBtn.addEventListener('click', closeModal);
    cancelEditBtn.addEventListener('click', closeModal);

    // Close modal on outside click
    editModal.addEventListener('click', (e) => {
        if (e.target === editModal) {
            closeModal();
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && editModal.classList.contains('active')) {
            closeModal();
        }
    });
}

// ==================== API FUNCTIONS ====================

// Fetch all tasks
async function fetchTasks() {
    try {
        showLoading();

        const response = await fetch(API_URL);
        const result = await response.json();

        if (response.ok) {
            tasks = result.data;
            renderTasks();
            updateStats();
        } else {
            showError('Failed to fetch tasks');
        }
    } catch (error) {
        console.error('Error fetching tasks:', error);
        showError('Network error. Please check your connection.');
    } finally {
        hideLoading();
    }
}

// Create new task
async function createTask(taskData) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        });

        const result = await response.json();

        if (response.ok) {
            tasks.unshift(result.data); // Add to beginning
            renderTasks();
            updateStats();
            showSuccess('Task created successfully!');
            return true;
        } else {
            showError(result.message || 'Failed to create task');
            return false;
        }
    } catch (error) {
        console.error('Error creating task:', error);
        showError('Network error. Please try again.');
        return false;
    }
}

// Update task
async function updateTask(id, taskData) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        });

        const result = await response.json();

        if (response.ok) {
            const index = tasks.findIndex(t => t._id === id);
            if (index !== -1) {
                tasks[index] = result.data;
            }
            renderTasks();
            updateStats();
            showSuccess('Task updated successfully!');
            return true;
        } else {
            showError(result.message || 'Failed to update task');
            return false;
        }
    } catch (error) {
        console.error('Error updating task:', error);
        showError('Network error. Please try again.');
        return false;
    }
}

// Delete task
async function deleteTask(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (response.ok) {
            tasks = tasks.filter(t => t._id !== id);
            renderTasks();
            updateStats();
            showSuccess('Task deleted successfully!');
            return true;
        } else {
            showError(result.message || 'Failed to delete task');
            return false;
        }
    } catch (error) {
        console.error('Error deleting task:', error);
        showError('Network error. Please try again.');
        return false;
    }
}

// Toggle task status
async function toggleTaskStatus(id) {
    const task = tasks.find(t => t._id === id);
    if (!task) return;

    const newStatus = task.status === 'pending' ? 'completed' : 'pending';
    await updateTask(id, { status: newStatus });
}

// ==================== EVENT HANDLERS ====================

// Handle create task form submission
async function handleCreateTask(e) {
    e.preventDefault();

    const taskData = {
        title: taskTitle.value.trim(),
        description: taskDescription.value.trim(),
        priority: taskPriority.value
    };

    const success = await createTask(taskData);

    if (success) {
        taskForm.reset();
    }
}

// Handle update task form submission
async function handleUpdateTask(e) {
    e.preventDefault();

    const id = editTaskId.value;
    const taskData = {
        title: editTaskTitle.value.trim(),
        description: editTaskDescription.value.trim(),
        priority: editTaskPriority.value,
        status: editTaskStatus.value
    };

    const success = await updateTask(id, taskData);

    if (success) {
        closeModal();
    }
}

// Handle edit button click
function handleEditTask(id) {
    const task = tasks.find(t => t._id === id);
    if (!task) return;

    editTaskId.value = task._id;
    editTaskTitle.value = task.title;
    editTaskDescription.value = task.description;
    editTaskPriority.value = task.priority;
    editTaskStatus.value = task.status;

    openModal();
}

// Handle delete button click
async function handleDeleteTask(id) {
    const task = tasks.find(t => t._id === id);
    if (!task) return;

    const confirmed = confirm(`Are you sure you want to delete "${task.title}"?`);

    if (confirmed) {
        await deleteTask(id);
    }
}

// ==================== UI FUNCTIONS ====================

// Render all tasks
function renderTasks() {
    if (tasks.length === 0) {
        tasksContainer.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';

    tasksContainer.innerHTML = tasks.map((task, index) => `
    <div class="task-card priority-${task.priority} status-${task.status}" style="animation-delay: ${index * 0.05}s">
      <div class="task-header">
        <h3 class="task-title">${escapeHtml(task.title)}</h3>
        <div class="task-badges">
          <span class="badge badge-priority">${task.priority}</span>
          <span class="badge badge-status ${task.status === 'completed' ? 'completed' : ''}">${task.status}</span>
        </div>
      </div>
      
      <p class="task-description">${escapeHtml(task.description)}</p>
      
      <div class="task-meta">
        <span>Created: ${formatDate(task.createdAt)}</span>
        ${task.updatedAt !== task.createdAt ? `<span>Updated: ${formatDate(task.updatedAt)}</span>` : ''}
      </div>
      
      <div class="task-actions">
        <button 
          class="btn-icon-only btn-complete" 
          onclick="toggleTaskStatus('${task._id}')"
          title="${task.status === 'pending' ? 'Mark as completed' : 'Mark as pending'}"
        >
          ${task.status === 'pending' ? '✓' : '↺'}
        </button>
        <button 
          class="btn-icon-only btn-edit" 
          onclick="handleEditTask('${task._id}')"
          title="Edit task"
        >
          ✎
        </button>
        <button 
          class="btn-icon-only btn-delete" 
          onclick="handleDeleteTask('${task._id}')"
          title="Delete task"
        >
          🗑
        </button>
      </div>
    </div>
  `).join('');
}

// Update statistics
function updateStats() {
    const total = tasks.length;
    const pending = tasks.filter(t => t.status === 'pending').length;
    const completed = tasks.filter(t => t.status === 'completed').length;

    totalTasksEl.textContent = total;
    pendingTasksEl.textContent = pending;
    completedTasksEl.textContent = completed;
}

// Show loading state
function showLoading() {
    loadingState.style.display = 'block';
    tasksContainer.style.display = 'none';
    emptyState.style.display = 'none';
}

// Hide loading state
function hideLoading() {
    loadingState.style.display = 'none';
    tasksContainer.style.display = 'grid';
}

// Open modal
function openModal() {
    editModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    editModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    editForm.reset();
}

// ==================== UTILITY FUNCTIONS ====================

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;

    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
    });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Show success message
function showSuccess(message) {
    // Simple console log for now - could be enhanced with toast notifications
    console.log('✅ Success:', message);
}

// Show error message
function showError(message) {
    // Simple console log and alert for now - could be enhanced with toast notifications
    console.error('❌ Error:', message);
    alert(message);
}
