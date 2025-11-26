// API Base URL
const API_URL = 'http://localhost:3000/api';

// Check authentication on page load
window.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadUserInfo();
    loadForms();
});

// Check if user is authenticated
function checkAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '/login';
    }
}

// Load user information
function loadUserInfo() {
    const user = getUserData();
    if (user) {
        document.getElementById('userName').textContent = user.username;
        document.getElementById('userAvatar').textContent = user.username.charAt(0).toUpperCase();
    }
}

// Show message to user
function showMessage(message, type = 'error') {
    const messageDiv = document.getElementById('message');
    messageDiv.innerHTML = `
    <div class="alert alert-${type}">
      ${message}
    </div>
  `;

    // Auto-hide after 5 seconds
    setTimeout(() => {
        messageDiv.innerHTML = '';
    }, 5000);
}

// Get auth token
function getAuthToken() {
    return localStorage.getItem('token');
}

// Get user data
function getUserData() {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
}

// Handle logout
function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
}

// Handle form submission
document.getElementById('formDataForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const description = document.getElementById('description').value.trim();

    if (!title || !description) {
        showMessage('Please fill in all fields!');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/forms`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getAuthToken()}`
            },
            body: JSON.stringify({ title, description })
        });

        const data = await response.json();

        if (data.success) {
            showMessage('Form submitted successfully!', 'success');

            // Clear form
            document.getElementById('formDataForm').reset();

            // Reload forms
            loadForms();
        } else {
            showMessage(data.message || 'Failed to submit form!');
        }
    } catch (error) {
        console.error('Form submission error:', error);
        showMessage('An error occurred. Please try again.');
    }
});

// Load all forms
async function loadForms() {
    const container = document.getElementById('formsContainer');
    container.innerHTML = '<div class="spinner"></div>';

    try {
        const response = await fetch(`${API_URL}/forms`, {
            headers: {
                'Authorization': `Bearer ${getAuthToken()}`
            }
        });

        const data = await response.json();

        if (data.success) {
            if (data.data.length === 0) {
                container.innerHTML = `
          <div class="empty-state">
            <div class="empty-state-icon">📝</div>
            <p>No forms submitted yet. Create your first form above!</p>
          </div>
        `;
            } else {
                displayForms(data.data);
            }
        } else {
            container.innerHTML = `
        <div class="empty-state">
          <p style="color: var(--error-color);">Failed to load forms</p>
        </div>
      `;
        }
    } catch (error) {
        console.error('Load forms error:', error);
        container.innerHTML = `
      <div class="empty-state">
        <p style="color: var(--error-color);">An error occurred while loading forms</p>
      </div>
    `;
    }
}

// Display forms
function displayForms(forms) {
    const container = document.getElementById('formsContainer');

    const formsHTML = forms.map(form => {
        const date = new Date(form.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        return `
      <div class="form-item">
        <h4>${escapeHtml(form.title)}</h4>
        <p>${escapeHtml(form.description)}</p>
        <div class="form-item-meta">
          <span class="form-item-date">${date}</span>
          <button class="btn-delete" onclick="deleteForm('${form._id}')">Delete</button>
        </div>
      </div>
    `;
    }).join('');

    container.innerHTML = `<div class="forms-grid">${formsHTML}</div>`;
}

// Delete form
async function deleteForm(formId) {
    if (!confirm('Are you sure you want to delete this form?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/forms/${formId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${getAuthToken()}`
            }
        });

        const data = await response.json();

        if (data.success) {
            showMessage('Form deleted successfully!', 'success');
            loadForms();
        } else {
            showMessage(data.message || 'Failed to delete form!');
        }
    } catch (error) {
        console.error('Delete form error:', error);
        showMessage('An error occurred. Please try again.');
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
