// ============================================================================
// THEME MANAGEMENT
// ============================================================================

const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Initialize theme
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark-mode' : 'light-mode');
    setTheme(theme);
}

function setTheme(theme) {
    document.body.classList.remove('light-mode', 'dark-mode');
    document.body.classList.add(theme);
    localStorage.setItem('theme', theme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const isDark = document.body.classList.contains('dark-mode');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
}

themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark-mode');
    setTheme(isDark ? 'light-mode' : 'dark-mode');
});

// ============================================================================
// FORM ELEMENTS
// ============================================================================

const loginFormElement = document.getElementById('loginFormElement');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberMeCheckbox = document.getElementById('rememberMe');
const loginBtn = document.getElementById('loginBtn');
const togglePasswordBtn = document.getElementById('togglePassword');
const spinner = document.getElementById('spinner');
const forgotPasswordLink = document.getElementById('forgotPasswordLink');
const signupLink = document.getElementById('signupLink');
const formContainer = document.getElementById('loginForm');
const successMessage = document.getElementById('successMessage');

// ============================================================================
// EMAIL VALIDATION
// ============================================================================

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateEmail() {
    const email = emailInput.value.trim();
    const emailError = document.getElementById('emailError');

    if (!email) {
        emailInput.classList.add('error');
        emailError.textContent = 'Email is required';
        emailError.classList.add('show');
        return false;
    }

    if (!isValidEmail(email)) {
        emailInput.classList.add('error');
        emailError.textContent = 'Please enter a valid email address';
        emailError.classList.add('show');
        return false;
    }

    emailInput.classList.remove('error');
    emailError.classList.remove('show');
    return true;
}

emailInput.addEventListener('blur', validateEmail);
emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('error')) {
        validateEmail();
    }
});

// ============================================================================
// PASSWORD VALIDATION & STRENGTH
// ============================================================================

function calculatePasswordStrength(password) {
    let strength = 0;
    
    // Length checks
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    
    // Character variety checks
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strength <= 2) return 'weak';
    if (strength <= 4) return 'fair';
    if (strength <= 5) return 'good';
    return 'strong';
}

function updatePasswordStrength() {
    const password = passwordInput.value;
    const strengthElement = document.getElementById('passwordStrength');
    const strengthText = document.getElementById('strengthText');

    if (password.length === 0) {
        strengthElement.classList.remove('active', 'weak', 'fair', 'good', 'strong');
        return;
    }

    const strength = calculatePasswordStrength(password);
    strengthElement.classList.remove('weak', 'fair', 'good', 'strong');
    strengthElement.classList.add('active', strength);
    strengthText.textContent = strength.charAt(0).toUpperCase() + strength.slice(1);
}

function validatePassword() {
    const password = passwordInput.value;
    const passwordError = document.getElementById('passwordError');

    if (!password) {
        passwordInput.classList.add('error');
        passwordError.textContent = 'Password is required';
        passwordError.classList.add('show');
        return false;
    }

    if (password.length < 8) {
        passwordInput.classList.add('error');
        passwordError.textContent = 'Password must be at least 8 characters';
        passwordError.classList.add('show');
        return false;
    }

    passwordInput.classList.remove('error');
    passwordError.classList.remove('show');
    return true;
}

passwordInput.addEventListener('input', updatePasswordStrength);
passwordInput.addEventListener('blur', validatePassword);
passwordInput.addEventListener('input', () => {
    if (passwordInput.classList.contains('error')) {
        validatePassword();
    }
});

// ============================================================================
// PASSWORD VISIBILITY TOGGLE
// ============================================================================

togglePasswordBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const type = passwordInput.getAttribute('type');
    const newType = type === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', newType);
    togglePasswordBtn.textContent = newType === 'password' ? '👁️' : '👁️‍🗨️';
});

// ============================================================================
// FORM SUBMISSION
// ============================================================================

loginFormElement.addEventListener('submit', async (e) => {
    e.preventDefault();

    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();

    if (!isEmailValid || !isPasswordValid) {
        return;
    }

    // Show loading state
    loginBtn.disabled = true;
    loginBtn.classList.add('loading');

    // Simulate API call
    try {
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Success
        const credentials = {
            email: emailInput.value,
            rememberMe: rememberMeCheckbox.checked,
            timestamp: new Date().toISOString()
        };

        // Save credentials if remember me is checked
        if (rememberMeCheckbox.checked) {
            localStorage.setItem('rememberedEmail', emailInput.value);
        } else {
            localStorage.removeItem('rememberedEmail');
        }

        // Log for demonstration
        console.log('Login successful:', credentials);

        // Show success message
        formContainer.style.display = 'none';
        successMessage.style.display = 'block';

        // Reset form after 3 seconds (for demo purposes)
        setTimeout(() => {
            resetForm();
        }, 3000);

    } catch (error) {
        console.error('Login failed:', error);
        alert('Login failed. Please try again.');
    } finally {
        // Hide loading state
        loginBtn.disabled = false;
        loginBtn.classList.remove('loading');
    }
});

// ============================================================================
// FORM RESET
// ============================================================================

function resetForm() {
    loginFormElement.reset();
    emailInput.classList.remove('error');
    passwordInput.classList.remove('error');
    document.getElementById('emailError').classList.remove('show');
    document.getElementById('passwordError').classList.remove('show');
    document.getElementById('passwordStrength').classList.remove('active', 'weak', 'fair', 'good', 'strong');
    formContainer.style.display = 'block';
    successMessage.style.display = 'none';
}

// ============================================================================
// REMEMBER ME FUNCTIONALITY
// ============================================================================

function loadRememberedEmail() {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        emailInput.value = rememberedEmail;
        rememberMeCheckbox.checked = true;
    }
}

// ============================================================================
// FORGOT PASSWORD MODAL
// ============================================================================

const forgotPasswordModal = document.getElementById('forgotPasswordModal');
const modalOverlay = document.getElementById('modalOverlay');
const closeModal = document.getElementById('closeModal');
const resetForm_Element = document.getElementById('resetForm');
const resetEmailInput = document.getElementById('resetEmail');
const resetSuccess = document.getElementById('resetSuccess');

function openModal() {
    forgotPasswordModal.classList.add('show');
    modalOverlay.classList.add('show');
    resetForm_Element.style.display = 'block';
    resetSuccess.style.display = 'none';
    resetForm_Element.reset();
    resetEmailInput.classList.remove('error');
    document.getElementById('resetEmailError').classList.remove('show');
}

function closeModalFunc() {
    forgotPasswordModal.classList.remove('show');
    modalOverlay.classList.remove('show');
}

forgotPasswordLink.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
});

closeModal.addEventListener('click', closeModalFunc);
modalOverlay.addEventListener('click', closeModalFunc);

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && forgotPasswordModal.classList.contains('show')) {
        closeModalFunc();
    }
});

// ============================================================================
// FORGOT PASSWORD FORM VALIDATION
// ============================================================================

function validateResetEmail() {
    const email = resetEmailInput.value.trim();
    const resetEmailError = document.getElementById('resetEmailError');

    if (!email) {
        resetEmailInput.classList.add('error');
        resetEmailError.textContent = 'Email is required';
        resetEmailError.classList.add('show');
        return false;
    }

    if (!isValidEmail(email)) {
        resetEmailInput.classList.add('error');
        resetEmailError.textContent = 'Please enter a valid email address';
        resetEmailError.classList.add('show');
        return false;
    }

    resetEmailInput.classList.remove('error');
    resetEmailError.classList.remove('show');
    return true;
}

resetEmailInput.addEventListener('blur', validateResetEmail);
resetEmailInput.addEventListener('input', () => {
    if (resetEmailInput.classList.contains('error')) {
        validateResetEmail();
    }
});

// ============================================================================
// FORGOT PASSWORD FORM SUBMISSION
// ============================================================================

resetForm_Element.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validateResetEmail()) {
        return;
    }

    const submitButton = resetForm_Element.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    submitButton.disabled = true;
    submitButton.innerHTML = '<span class="spinner"></span>';

    // Simulate API call
    try {
        await new Promise(resolve => setTimeout(resolve, 1500));

        console.log('Password reset email sent to:', resetEmailInput.value);

        // Show success message
        resetForm_Element.style.display = 'none';
        resetSuccess.style.display = 'block';

        // Auto close after 3 seconds
        setTimeout(() => {
            closeModalFunc();
        }, 3000);

    } catch (error) {
        console.error('Password reset failed:', error);
        alert('Failed to send reset email. Please try again.');
    } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = originalText;
    }
});

// ============================================================================
// SOCIAL LOGIN BUTTONS
// ============================================================================

const googleBtn = document.querySelector('.google-btn');
const githubBtn = document.querySelector('.github-btn');

googleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('Google login clicked - Ready for OAuth integration');
    alert('Google login integration ready. Configure OAuth settings in your backend.');
});

githubBtn.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('GitHub login clicked - Ready for OAuth integration');
    alert('GitHub login integration ready. Configure OAuth settings in your backend.');
});

// ============================================================================
// SIGN UP LINK
// ============================================================================

signupLink.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('Sign up link clicked - Ready for sign-up page integration');
    alert('Sign up page ready for integration. Link to your sign-up page here.');
});

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    loadRememberedEmail();
    updatePasswordStrength();
});

// ============================================================================
// FORM INPUT ENHANCEMENTS
// ============================================================================

// Enter key submits form
emailInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        passwordInput.focus();
    }
});

passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        loginBtn.click();
    }
});

// Prevent form submission while loading
loginFormElement.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && loginBtn.disabled) {
        e.preventDefault();
    }
});
