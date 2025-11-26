import Router from './router.js';
import { validateField, checkPasswordStrength, updateStrengthMeter } from './validation.js';

// Mock Data
let users = [
    { name: 'John Doe', email: 'john@example.com' },
    { name: 'Jane Smith', email: 'jane@example.com' }
];

// Views
const HomeView = () => `
    <div style="text-align: center; padding: 4rem 0;">
        <h1>Welcome to Cognifyz Task 4</h1>
        <p style="font-size: 1.2rem;">Experience advanced form validation and dynamic DOM manipulation.</p>
        <a href="/register" class="btn" style="width: auto; padding: 1rem 2rem;" data-link>Get Started</a>
    </div>
`;

const RegisterView = () => `
    <div class="form-card">
        <h2 style="margin-bottom: 1.5rem; text-align: center;">Create Account</h2>
        <form id="registerForm">
            <div class="form-group">
                <label class="form-label">Full Name</label>
                <input type="text" class="form-input" id="fullName" placeholder="John Doe">
                <div class="error-message"></div>
            </div>
            <div class="form-group">
                <label class="form-label">Email Address</label>
                <input type="email" class="form-input" id="email" placeholder="john@example.com">
                <div class="error-message"></div>
            </div>
            <div class="form-group">
                <label class="form-label">Password</label>
                <input type="password" class="form-input" id="password" placeholder="••••••••">
                <div class="strength-meter">
                    <div class="strength-segment"></div>
                    <div class="strength-segment"></div>
                    <div class="strength-segment"></div>
                    <div class="strength-segment"></div>
                </div>
                <div class="strength-text"></div>
                <div class="error-message"></div>
            </div>
            <div class="form-group">
                <label class="form-label">Confirm Password</label>
                <input type="password" class="form-input" id="confirmPassword" placeholder="••••••••">
                <div class="error-message"></div>
            </div>
            <button type="submit" class="btn">Register</button>
        </form>
    </div>
`;

const UsersView = () => `
    <div>
        <h1>Registered Users</h1>
        <p>Dynamic list of users added via DOM manipulation.</p>
        <div class="users-grid" id="usersGrid">
            ${users.map(user => `
                <div class="user-card">
                    <div class="user-avatar">${user.name.charAt(0)}</div>
                    <h3>${user.name}</h3>
                    <p style="margin-bottom: 0; font-size: 0.9rem;">${user.email}</p>
                </div>
            `).join('')}
        </div>
    </div>
`;

// Route Logic
const routes = [
    { path: '/', view: async () => HomeView() },
    {
        path: '/register',
        view: async () => RegisterView(),
        afterRender: () => {
            const form = document.getElementById('registerForm');
            const nameInput = document.getElementById('fullName');
            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');
            const confirmInput = document.getElementById('confirmPassword');

            // Real-time Validation
            nameInput.addEventListener('input', () => validateField(nameInput, { required: true, minLength: 3 }));
            emailInput.addEventListener('input', () => validateField(emailInput, { required: true, email: true }));

            passwordInput.addEventListener('input', () => {
                const strength = checkPasswordStrength(passwordInput.value);
                updateStrengthMeter(strength);
                validateField(passwordInput, { required: true, minLength: 8 });
                if (confirmInput.value) validateField(confirmInput, { match: '#password' });
            });

            confirmInput.addEventListener('input', () => validateField(confirmInput, { match: '#password' }));

            // Form Submission
            form.addEventListener('submit', (e) => {
                e.preventDefault();

                const isNameValid = validateField(nameInput, { required: true, minLength: 3 });
                const isEmailValid = validateField(emailInput, { required: true, email: true });
                const isPasswordValid = validateField(passwordInput, { required: true, minLength: 8 });
                const isConfirmValid = validateField(confirmInput, { match: '#password' });

                if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid) {
                    // Add User
                    users.push({ name: nameInput.value, email: emailInput.value });
                    alert('Registration Successful!');
                    window.router.navigateTo('/users');
                }
            });
        }
    },
    { path: '/users', view: async () => UsersView() }
];

// Initialize Router
document.addEventListener('DOMContentLoaded', () => {
    window.router = new Router(routes);
});
