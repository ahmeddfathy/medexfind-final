// ==================== User Type Switching ====================
document.addEventListener('DOMContentLoaded', function() {
    const typeButtons = document.querySelectorAll('.type-btn');
    const forms = document.querySelectorAll('.auth-form');
    let currentUserType = 'patient';

    // Handle user type switching
    typeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const type = this.getAttribute('data-type');
            currentUserType = type;

            // Update active button
            typeButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Show corresponding form (for register page)
            if (document.getElementById('patientForm') && document.getElementById('pharmacyForm')) {
                if (type === 'patient') {
                    document.getElementById('patientForm').classList.add('active');
                    document.getElementById('pharmacyForm').classList.remove('active');
                } else {
                    document.getElementById('pharmacyForm').classList.add('active');
                    document.getElementById('patientForm').classList.remove('active');
                }
            }
        });
    });

    // ==================== Password Toggle ====================
    const togglePasswordButtons = document.querySelectorAll('.toggle-password');
    
    togglePasswordButtons.forEach(button => {
        button.addEventListener('click', function() {
            const passwordInput = this.previousElementSibling;
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // ==================== File Upload Preview ====================
    const logoInput = document.getElementById('pharmacy-logo');
    if (logoInput) {
        logoInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            const preview = document.getElementById('logoPreview');
            
            if (file) {
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    preview.innerHTML = `<img src="${e.target.result}" alt="Logo Preview">`;
                };
                
                reader.readAsDataURL(file);
            }
        });
    }

    // ==================== Patient Form Submission ====================
    const patientForm = document.getElementById('patientForm');
    if (patientForm) {
        patientForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Validation
            if (!validatePatientForm(data)) {
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('.btn-submit');
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                console.log('Patient Registration Data:', data);
                
                // Store user data in localStorage (for demo purposes)
                const userData = {
                    type: 'patient',
                    ...data
                };
                localStorage.setItem('currentUser', JSON.stringify(userData));
                
                // Show success message
                showMessage('success', 'تم إنشاء الحساب بنجاح! جاري تحويلك...');
                
                // Redirect to patient dashboard
                setTimeout(() => {
                    window.location.href = 'patient-dashboard.html';
                }, 1500);
            }, 1500);
        });
    }

    // ==================== Pharmacy Form Submission ====================
    const pharmacyForm = document.getElementById('pharmacyForm');
    if (pharmacyForm) {
        pharmacyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Validation
            if (!validatePharmacyForm(data)) {
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('.btn-submit');
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                console.log('Pharmacy Registration Data:', data);
                
                // Store user data in localStorage (for demo purposes)
                const userData = {
                    type: 'pharmacy',
                    ...data
                };
                localStorage.setItem('currentUser', JSON.stringify(userData));
                
                // Show success message
                showMessage('success', 'تم تسجيل الصيدلية بنجاح! جاري تحويلك...');
                
                // Redirect to pharmacy dashboard
                setTimeout(() => {
                    window.location.href = 'dashboard.html?type=pharmacy';
                }, 1500);
            }, 1500);
        });
    }

    // ==================== Login Form Submission ====================
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Validation
            if (!validateLoginForm(data)) {
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('.btn-submit');
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                console.log('Login Data:', data);
                console.log('User Type:', currentUserType);
                
                // Store user data in localStorage (for demo purposes)
                const userData = {
                    type: currentUserType,
                    contact: data.contact,
                    loggedIn: true
                };
                localStorage.setItem('currentUser', JSON.stringify(userData));
                
                // Show success message
                showMessage('success', 'تم تسجيل الدخول بنجاح! جاري تحويلك...');
                
                // Redirect based on user type
                setTimeout(() => {
                    if (currentUserType === 'pharmacy') {
                        window.location.href = 'dashboard.html?type=pharmacy';
                    } else {
                        window.location.href = 'patient-dashboard.html';
                    }
                }, 1500);
            }, 1500);
        });
    }

    // ==================== Social Login Buttons ====================
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(button => {
        button.addEventListener('click', function() {
            const provider = this.classList.contains('google') ? 'Google' : 'Facebook';
            showMessage('info', `جاري تسجيل الدخول عبر ${provider}...`);
            // Here you would implement actual OAuth flow
        });
    });
});

// ==================== Validation Functions ====================
function validatePatientForm(data) {
    // Check if passwords match
    if (data.password !== data.confirmPassword) {
        showMessage('error', 'كلمات المرور غير متطابقة');
        return false;
    }
    
    // Check password strength
    if (data.password.length < 6) {
        showMessage('error', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل');
        return false;
    }
    
    // Validate contact (email or phone)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^01[0-2,5]{1}[0-9]{8}$/;
    
    if (!emailRegex.test(data.contact) && !phoneRegex.test(data.contact)) {
        showMessage('error', 'يرجى إدخال إيميل أو رقم موبايل صحيح');
        return false;
    }
    
    return true;
}

function validatePharmacyForm(data) {
    // Check if passwords match
    if (data.password !== data.confirmPassword) {
        showMessage('error', 'كلمات المرور غير متطابقة');
        return false;
    }
    
    // Check password strength
    if (data.password.length < 6) {
        showMessage('error', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل');
        return false;
    }
    
    // Validate phone number
    const phoneRegex = /^01[0-2,5]{1}[0-9]{8}$/;
    if (!phoneRegex.test(data.phone)) {
        showMessage('error', 'يرجى إدخال رقم موبايل صحيح');
        return false;
    }
    
    // Validate working hours
    if (data.openTime && data.closeTime) {
        if (data.openTime >= data.closeTime) {
            showMessage('error', 'وقت الإغلاق يجب أن يكون بعد وقت الفتح');
            return false;
        }
    }
    
    return true;
}

function validateLoginForm(data) {
    // Check if contact is provided
    if (!data.contact || data.contact.trim() === '') {
        showMessage('error', 'يرجى إدخال الإيميل أو رقم الموبايل');
        return false;
    }
    
    // Check if password is provided
    if (!data.password || data.password.trim() === '') {
        showMessage('error', 'يرجى إدخال كلمة المرور');
        return false;
    }
    
    return true;
}

// ==================== Message Display Function ====================
function showMessage(type, text) {
    // Remove existing messages
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message
    const message = document.createElement('div');
    message.className = `message ${type}`;
    
    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';
    
    message.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${text}</span>
    `;
    
    // Insert message at the top of the form
    const form = document.querySelector('.auth-form.active');
    if (form) {
        form.insertBefore(message, form.firstChild);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            message.remove();
        }, 5000);
    }
}

// ==================== Check if User is Already Logged In ====================
window.addEventListener('load', function() {
    const currentUser = localStorage.getItem('currentUser');
    
    if (currentUser) {
        const userData = JSON.parse(currentUser);
        
        // If on login or register page and user is logged in, redirect to dashboard
        if (window.location.pathname.includes('login.html') || 
            window.location.pathname.includes('register.html')) {
            
            if (userData.loggedIn) {
                window.location.href = `dashboard.html?type=${userData.type}`;
            }
        }
    }
});

// ==================== Logout Function (for use in other pages) ====================
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// ==================== Get Current User (for use in other pages) ====================
function getCurrentUser() {
    const userData = localStorage.getItem('currentUser');
    return userData ? JSON.parse(userData) : null;
}

// ==================== Form Input Animations ====================
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('.form-group input, .form-group select');
    
    inputs.forEach(input => {
        // Add focus animation
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        // Remove focus animation
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Check if input has value on load
        if (input.value !== '') {
            input.parentElement.classList.add('focused');
        }
    });
});

// ==================== Prevent Form Resubmission ====================
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}
