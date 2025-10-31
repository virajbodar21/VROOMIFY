document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('adminLoginForm');
    const errorMessage = document.getElementById('loginError');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('rememberMe').checked;
            
            if (validateLogin(username, password)) {
                performLogin(username, password, rememberMe);
            } else {
                showLoginError('Please enter both username and password');
            }
        });
    }
    
    const togglePassword = document.getElementById('togglePassword');
    if (togglePassword) {
        togglePassword.addEventListener('click', function() {
            const passwordInput = document.getElementById('password');
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    }
});

function validateLogin(username, password) {
    return username.trim() !== '' && password.trim() !== '';
}

function performLogin(username, password, rememberMe) {
    const submitBtn = document.querySelector('#adminLoginForm button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        const validCredentials = checkCredentials(username, password);
        
        if (validCredentials) {
            const adminData = {
                username: username,
                loginTime: new Date().toISOString(),
                rememberMe: rememberMe
            };
            
            if (rememberMe) {
                localStorage.setItem('vroomify_admin', JSON.stringify(adminData));
            } else {
                sessionStorage.setItem('vroomify_admin', JSON.stringify(adminData));
            }
            
            showLoginSuccess('Login successful! Redirecting...');
            
            setTimeout(() => {
                window.location.href = 'admin-dashboard.html';
            }, 1500);
        } else {
            showLoginError('Invalid username or password');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }, 1500);
}

function checkCredentials(username, password) {
    const validUsers = [
        { username: 'admin', password: 'admin123' },
        { username: 'vroomify', password: 'vroomify2024' },
        { username: 'manager', password: 'manage123' }
    ];
    
    return validUsers.some(user => 
        user.username === username && user.password === password
    );
}

function showLoginError(message) {
    const errorElement = document.getElementById('loginError');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        
        setTimeout(() => {
            errorElement.style.display = 'none';
        }, 5000);
    }
    
    document.getElementById('username').classList.add('error');
    document.getElementById('password').classList.add('error');
}

function showLoginSuccess(message) {
    const successElement = document.createElement('div');
    successElement.className = 'login-success';
    successElement.innerHTML = `
        <i class="fas fa-check-circle"></i>
        ${message}
    `;
    successElement.style.cssText = `
        background: #d4edda;
        color: #155724;
        padding: 12px;
        border-radius: 5px;
        margin-bottom: 20px;
        text-align: center;
        border: 1px solid #c3e6cb;
    `;
    
    const form = document.getElementById('adminLoginForm');
    form.parentNode.insertBefore(successElement, form);
}

function checkExistingLogin() {
    const adminData = localStorage.getItem('vroomify_admin') || sessionStorage.getItem('vroomify_admin');
    
    if (adminData) {
        const admin = JSON.parse(adminData);
        const loginTime = new Date(admin.loginTime);
        const currentTime = new Date();
        const hoursDiff = (currentTime - loginTime) / (1000 * 60 * 60);
        
        if (hoursDiff < 24) {
            window.location.href = 'admin-dashboard.html';
        } else {
            localStorage.removeItem('vroomify_admin');
            sessionStorage.removeItem('vroomify_admin');
        }
    }
}

function logout() {
    localStorage.removeItem('vroomify_admin');
    sessionStorage.removeItem('vroomify_admin');
    window.location.href = 'admin-login.html';
}

function checkAdminAuth() {
    const adminData = localStorage.getItem('vroomify_admin') || sessionStorage.getItem('vroomify_admin');
    
    if (!adminData) {
        window.location.href = 'admin-login.html';
        return;
    }
    
    const admin = JSON.parse(adminData);
    const loginTime = new Date(admin.loginTime);
    const currentTime = new Date();
    const hoursDiff = (currentTime - loginTime) / (1000 * 60 * 60);
    
    if (hoursDiff >= 24) {
        localStorage.removeItem('vroomify_admin');
        sessionStorage.removeItem('vroomify_admin');
        window.location.href = 'admin-login.html';
    }
}

function getCurrentAdmin() {
    const adminData = localStorage.getItem('vroomify_admin') || sessionStorage.getItem('vroomify_admin');
    return adminData ? JSON.parse(adminData) : null;
}

function initAdminSession() {
    const admin = getCurrentAdmin();
    if (admin) {
        const userAvatar = document.querySelector('.user-avatar');
        const userName = document.querySelector('.user-info span');
        
        if (userAvatar) {
            userAvatar.textContent = admin.username.charAt(0).toUpperCase();
        }
        if (userName) {
            userName.textContent = admin.username;
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('admin-') && !window.location.pathname.includes('admin-login.html')) {
        checkAdminAuth();
        initAdminSession();
    }
    
    if (window.location.pathname.includes('admin-login.html')) {
        checkExistingLogin();
    }
    
    const logoutBtn = document.querySelector('.menu-item[href="#"]');
    if (logoutBtn && logoutBtn.querySelector('.fa-sign-out-alt')) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }
});