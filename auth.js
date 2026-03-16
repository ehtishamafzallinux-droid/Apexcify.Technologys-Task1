// ========== AUTHENTICATION SYSTEM ==========

// Current active form
let currentForm = 'login';

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Check if we're on login page
    if (window.location.pathname.includes('login.html')) {
        // Check URL hash for signup
        if (window.location.hash === '#signup') {
            showSignup();
        }
        
        // Setup password strength checker
        const passwordInput = document.getElementById('signupPassword');
        if (passwordInput) {
            passwordInput.addEventListener('input', checkPasswordStrength);
        }
        
        // Setup password match checker
        const confirmInput = document.getElementById('signupConfirm');
        if (confirmInput) {
            confirmInput.addEventListener('input', checkPasswordMatch);
        }
    }
});

// ========== FORM TOGGLES ==========
function showLogin() {
    currentForm = 'login';
    
    // Update toggle buttons
    document.getElementById('loginBtn').classList.add('active');
    document.getElementById('signupBtn').classList.remove('active');
    
    // Show login form, hide signup
    document.getElementById('loginForm').classList.add('active');
    document.getElementById('signupForm').classList.remove('active');
    
    // Update URL hash
    window.location.hash = '';
}

function showSignup() {
    currentForm = 'signup';
    
    // Update toggle buttons
    document.getElementById('signupBtn').classList.add('active');
    document.getElementById('loginBtn').classList.remove('active');
    
    // Show signup form, hide login
    document.getElementById('signupForm').classList.add('active');
    document.getElementById('loginForm').classList.remove('active');
    
    // Update URL hash
    window.location.hash = 'signup';
}

// ========== PASSWORD TOGGLE ==========
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = event.currentTarget;
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// ========== PASSWORD STRENGTH CHECKER ==========
function checkPasswordStrength() {
    const password = document.getElementById('signupPassword').value;
    const bars = document.querySelectorAll('.strength-bar');
    
    // Reset bars
    bars.forEach(bar => {
        bar.classList.remove('weak', 'medium', 'strong');
    });
    
    if (!password) return;
    
    let strength = 0;
    
    // Check length
    if (password.length >= 8) strength++;
    if (password.length >= 10) strength++;
    
    // Check for numbers
    if (/\d/.test(password)) strength++;
    
    // Check for special characters
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;
    
    // Check for uppercase
    if (/[A-Z]/.test(password)) strength++;
    
    // Update bars based on strength
    if (strength <= 2) {
        bars[0].classList.add('weak');
    } else if (strength <= 4) {
        bars[0].classList.add('medium');
        bars[1].classList.add('medium');
    } else {
        bars[0].classList.add('strong');
        bars[1].classList.add('strong');
        bars[2].classList.add('strong');
        bars[3].classList.add('strong');
    }
}

// ========== CHECK PASSWORD MATCH ==========
function checkPasswordMatch() {
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    const confirmGroup = document.getElementById('signupConfirm').closest('.input-group');
    
    if (confirm && password !== confirm) {
        confirmGroup.classList.add('error');
        
        // Add error message if not exists
        if (!confirmGroup.querySelector('.error-message')) {
            const errorMsg = document.createElement('div');
            errorMsg.className = 'error-message';
            errorMsg.textContent = 'Passwords do not match';
            confirmGroup.appendChild(errorMsg);
        }
    } else {
        confirmGroup.classList.remove('error');
        const errorMsg = confirmGroup.querySelector('.error-message');
        if (errorMsg) errorMsg.remove();
    }
}

// ========== HANDLE LOGIN ==========
async function handleLogin(event) {
    event.preventDefault();
    
    // Get form data
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const remember = document.getElementById('remember').checked;
    
    // Validate
    if (!email || !password) {
        showNotification('Please fill all fields', 'error');
        return;
    }
    
    // Show loading
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
    submitBtn.disabled = true;
    
    try {
        // Call API
        const response = await API.login(email, password);
        
        if (response.success) {
            // Save token
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));
            
            // Set remember me
            if (remember) {
                localStorage.setItem('remember', 'true');
            }
            
            showNotification('Login successful! Redirecting...', 'success');
            
            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            showNotification(response.message || 'Invalid credentials', 'error');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    } catch (error) {
        showNotification('Network error. Please try again.', 'error');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// ========== HANDLE SIGNUP ==========
async function handleSignup(event) {
    event.preventDefault();
    
    // Get form data
    const username = document.getElementById('signupUsername').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    const terms = document.getElementById('terms').checked;
    
    // Validate
    if (!username || !email || !password || !confirm) {
        showNotification('Please fill all fields', 'error');
        return;
    }
    
    if (username.length < 3) {
        showNotification('Username must be at least 3 characters', 'error');
        return;
    }
    
    if (password !== confirm) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    if (!terms) {
        showNotification('Please accept terms and conditions', 'error');
        return;
    }
    
    // Show loading
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating account...';
    submitBtn.disabled = true;
    
    try {
        // Call API
        const response = await API.signup({
            username,
            email,
            password
        });
        
        if (response.success) {
            // Auto login after signup
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));
            
            showNotification('Account created successfully! Redirecting...', 'success');
            
            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            showNotification(response.message || 'Signup failed', 'error');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    } catch (error) {
        showNotification('Network error. Please try again.', 'error');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// ========== SOCIAL LOGIN ==========
function socialLogin(provider) {
    showNotification(`Connecting to ${provider}...`, 'info');
    
    // Redirect to OAuth URL
    setTimeout(() => {
        window.location.href = `/auth/${provider}`;
    }, 1500);
}

// ========== VALIDATE EMAIL ==========
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ========== VALIDATE PASSWORD ==========
function validatePassword(password) {
    return password.length >= 8;
}