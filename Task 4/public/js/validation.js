export const validators = {
    required: (value) => value.trim() !== '',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    minLength: (value, min) => value.length >= min,
    match: (value, matchValue) => value === matchValue
};

export const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
};

export const updateStrengthMeter = (strength) => {
    const segments = document.querySelectorAll('.strength-segment');
    const text = document.querySelector('.strength-text');
    const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e'];
    const texts = ['Weak', 'Fair', 'Good', 'Strong'];

    segments.forEach((segment, index) => {
        if (index < strength) {
            segment.style.backgroundColor = colors[strength - 1] || colors[0];
        } else {
            segment.style.backgroundColor = 'transparent';
        }
    });

    text.textContent = strength > 0 ? texts[strength - 1] : '';
    text.style.color = strength > 0 ? (colors[strength - 1] || colors[0]) : '#94a3b8';
};

export const validateField = (input, rules, allInputs = {}) => {
    let isValid = true;
    let message = '';

    for (const [rule, param] of Object.entries(rules)) {
        if (rule === 'required' && !validators.required(input.value)) {
            isValid = false;
            message = 'This field is required';
            break;
        }
        if (rule === 'email' && !validators.email(input.value)) {
            isValid = false;
            message = 'Please enter a valid email';
            break;
        }
        if (rule === 'minLength' && !validators.minLength(input.value, param)) {
            isValid = false;
            message = `Must be at least ${param} characters`;
            break;
        }
        if (rule === 'match') {
            const matchInput = document.querySelector(param);
            if (matchInput && !validators.match(input.value, matchInput.value)) {
                isValid = false;
                message = 'Passwords do not match';
                break;
            }
        }
    }

    const errorElement = input.nextElementSibling;
    if (!isValid) {
        input.classList.add('error');
        input.classList.remove('success');
        if (errorElement) errorElement.textContent = message;
    } else {
        input.classList.remove('error');
        input.classList.add('success');
        if (errorElement) errorElement.textContent = '';
    }

    return isValid;
};
