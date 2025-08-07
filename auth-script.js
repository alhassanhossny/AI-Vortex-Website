// Authentication Pages JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all authentication page functionality
    initPasswordToggles();
    initPasswordStrength();
    initFormValidation();
    initSocialAuth();
    initAnimations();
});

// Password Visibility Toggle
function initPasswordToggles() {
    const passwordToggles = document.querySelectorAll('.password-toggle');
    
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

// Password Strength Checker
function initPasswordStrength() {
    const passwordInput = document.getElementById('password');
    if (!passwordInput) return;
    
    const strengthFill = document.getElementById('strength-fill');
    const strengthText = document.getElementById('strength-text');
    
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strength = checkPasswordStrength(password);
        
        // Remove existing classes
        strengthFill.classList.remove('weak', 'medium', 'strong');
        
        // Add appropriate class and update text
        if (strength.score > 0) {
            strengthFill.classList.add(strength.level);
            strengthText.textContent = strength.message;
        } else {
            strengthText.textContent = 'Password strength';
        }
    });
}

function checkPasswordStrength(password) {
    let score = 0;
    let message = '';
    let level = '';
    
    // Length check
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    
    // Character variety checks
    if (/[a-z]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    
    // Determine strength level
    if (score <= 2) {
        level = 'weak';
        message = 'Weak password';
    } else if (score <= 4) {
        level = 'medium';
        message = 'Medium strength';
    } else {
        level = 'strong';
        message = 'Strong password';
    }
    
    return { score, level, message };
}

// Form Validation
function initFormValidation() {
    const signinForm = document.getElementById('signin-form');
    const signupForm = document.getElementById('signup-form');
    
    if (signinForm) {
        signinForm.addEventListener('submit', handleSigninSubmit);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignupSubmit);
    }
    
    // Real-time validation
    const inputs = document.querySelectorAll('input[required], select[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    const fieldName = field.name;
    
    // Remove existing error state
    clearFieldError(event);
    
    // Validation rules
    let isValid = true;
    let errorMessage = '';
    
    switch (fieldName) {
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
            break;
            
        case 'password':
            if (value.length < 8) {
                isValid = false;
                errorMessage = 'Password must be at least 8 characters long';
            }
            break;
            
        case 'confirmPassword':
            const password = document.getElementById('password')?.value;
            if (value !== password) {
                isValid = false;
                errorMessage = 'Passwords do not match';
            }
            break;
            
        case 'firstName':
        case 'lastName':
            if (value.length < 2) {
                isValid = false;
                errorMessage = 'Name must be at least 2 characters long';
            }
            break;
            
        case 'useCase':
            if (!value) {
                isValid = false;
                errorMessage = 'Please select a use case';
            }
            break;
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    const wrapper = field.closest('.input-wrapper');
    wrapper.classList.add('error');
    
    // Remove existing error message
    const existingError = wrapper.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add new error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    wrapper.parentNode.appendChild(errorDiv);
}

function clearFieldError(event) {
    const field = event.target;
    const wrapper = field.closest('.input-wrapper');
    wrapper.classList.remove('error');
    
    const errorMessage = wrapper.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

function handleSigninSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validate all fields
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField({ target: input })) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showFormError('Please fix the errors above');
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Show success message (in real app, this would redirect to dashboard)
        showSuccessMessage('Sign in successful! Redirecting to dashboard...');
        
        // Simulate redirect
        setTimeout(() => {
            window.location.href = 'dashboard.html'; // Replace with actual dashboard URL
        }, 2000);
        
    }, 2000);
}

function handleSignupSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validate all fields
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField({ target: input })) {
            isValid = false;
        }
    });
    
    // Check terms agreement
    const termsCheckbox = document.getElementById('terms');
    if (!termsCheckbox.checked) {
        isValid = false;
        showFieldError(termsCheckbox, 'You must agree to the terms and conditions');
    }
    
    if (!isValid) {
        showFormError('Please fix the errors above');
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Show success message
        showSuccessMessage('Account created successfully! Welcome to AI-Vortex!');
        
        // Simulate redirect
        setTimeout(() => {
            window.location.href = 'dashboard.html'; // Replace with actual dashboard URL
        }, 2000);
        
    }, 2000);
}

function showFormError(message) {
    // Remove existing error
    const existingError = document.querySelector('.form-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Create error element
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-error';
    errorDiv.style.cssText = `
        background: #ff4757;
        color: white;
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1rem;
        text-align: center;
        font-weight: 500;
    `;
    errorDiv.textContent = message;
    
    // Insert at top of form
    const form = document.querySelector('.auth-form');
    form.insertBefore(errorDiv, form.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.remove();
        }
    }, 5000);
}

function showSuccessMessage(message) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.form-error, .form-success');
    existingMessages.forEach(msg => msg.remove());
    
    // Create success element
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success';
    successDiv.style.cssText = `
        background: #2ed573;
        color: white;
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1rem;
        text-align: center;
        font-weight: 500;
    `;
    successDiv.textContent = message;
    
    // Insert at top of form
    const form = document.querySelector('.auth-form');
    form.insertBefore(successDiv, form.firstChild);
}

// Social Authentication
function initSocialAuth() {
    const googleBtn = document.querySelector('.btn-google');
    const githubBtn = document.querySelector('.btn-github');
    
    if (googleBtn) {
        googleBtn.addEventListener('click', handleGoogleAuth);
    }
    
    if (githubBtn) {
        githubBtn.addEventListener('click', handleGithubAuth);
    }
}

function handleGoogleAuth() {
    // Show loading state
    const btn = event.target;
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connecting...';
    
    // Simulate OAuth flow
    setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = originalText;
        showSuccessMessage('Google authentication successful!');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }, 2000);
}

function handleGithubAuth() {
    // Show loading state
    const btn = event.target;
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connecting...';
    
    // Simulate OAuth flow
    setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = originalText;
        showSuccessMessage('GitHub authentication successful!');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }, 2000);
}

// Animations and Effects
function initAnimations() {
    // Add hover effects to form elements
    const inputs = document.querySelectorAll('.input-wrapper input, .input-wrapper select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.closest('.input-wrapper').style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.closest('.input-wrapper').style.transform = 'scale(1)';
        });
    });
    
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-social');
    buttons.forEach(button => {
        button.addEventListener('click', createRipple);
    });
}

function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    `;
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Enhanced password strength with debouncing
const debouncedPasswordCheck = debounce(function(password) {
    const strengthFill = document.getElementById('strength-fill');
    const strengthText = document.getElementById('strength-text');
    
    if (!strengthFill || !strengthText) return;
    
    const strength = checkPasswordStrength(password);
    strengthFill.classList.remove('weak', 'medium', 'strong');
    
    if (strength.score > 0) {
        strengthFill.classList.add(strength.level);
        strengthText.textContent = strength.message;
    } else {
        strengthText.textContent = 'Password strength';
    }
}, 300);

// Apply debounced password check
const passwordInput = document.getElementById('password');
if (passwordInput) {
    passwordInput.addEventListener('input', function() {
        debouncedPasswordCheck(this.value);
    });
}

// Form auto-save functionality
function initFormAutoSave() {
    const forms = document.querySelectorAll('.auth-form');
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select');
        inputs.forEach(input => {
            // Load saved data
            const savedValue = localStorage.getItem(`auth_${input.name}`);
            if (savedValue && !input.value) {
                input.value = savedValue;
            }
            
            // Save on input
            input.addEventListener('input', function() {
                localStorage.setItem(`auth_${this.name}`, this.value);
            });
        });
    });
}

// Clear saved data on successful submission
function clearSavedData() {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
        if (key.startsWith('auth_')) {
            localStorage.removeItem(key);
        }
    });
}

// Initialize auto-save
initFormAutoSave();

// Clear saved data when forms are successfully submitted
document.addEventListener('submit', function(event) {
    if (event.target.classList.contains('auth-form')) {
        // Clear saved data after successful submission
        setTimeout(clearSavedData, 1000);
    }
}); 