// ========================================
// USER DATABASE & AUTHENTICATION SYSTEM
// OTP-Based Authentication (Email/Phone)
// ========================================

const UserDatabase = {
    // Initialize database on first load
    init: function() {
        if (!localStorage.getItem('shopkingUsers')) {
            const demoUsers = [
                {
                    id: 'user_1',
                    firstName: 'John',
                    lastName: 'Doe',
                    email: 'john@example.com',
                    phone: '9876543210',
                    createdAt: new Date().toISOString(),
                    role: 'user'
                },
                {
                    id: 'user_2',
                    firstName: 'Jane',
                    lastName: 'Smith',
                    email: 'jane@example.com',
                    phone: '9876543211',
                    createdAt: new Date().toISOString(),
                    role: 'user'
                }
            ];
            localStorage.setItem('shopkingUsers', JSON.stringify(demoUsers));
        }
        
        // Initialize OTP storage
        if (!localStorage.getItem('shopkingOTPs')) {
            localStorage.setItem('shopkingOTPs', JSON.stringify({}));
        }
    },

    // Add new user
    addUser: function(userData) {
        const users = this.getAllUsers();
        const id = 'user_' + Date.now();
        
        const newUser = {
            id: id,
            firstName: userData.firstName,
            lastName: userData.lastName,
            email: userData.email,
            phone: userData.phone,
            createdAt: new Date().toISOString(),
            role: 'user'
        };
        
        users.push(newUser);
        localStorage.setItem('shopkingUsers', JSON.stringify(users));
        return newUser;
    },

    // Get all users
    getAllUsers: function() {
        return JSON.parse(localStorage.getItem('shopkingUsers')) || [];
    },

    // Find user by email
    findByEmail: function(email) {
        const users = this.getAllUsers();
        return users.find(user => user.email.toLowerCase() === email.toLowerCase());
    },

    // Find user by phone
    findByPhone: function(phone) {
        const users = this.getAllUsers();
        return users.find(user => user.phone === phone);
    },

    // Find user by email or phone
    findByEmailOrPhone: function(emailOrPhone) {
        return this.findByEmail(emailOrPhone) || this.findByPhone(emailOrPhone);
    }
};

// ========================================
// OTP SYSTEM
// ========================================

const OTPSystem = {
    // Generate random 6-digit OTP
    generateOTP: function() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    },

    // Send OTP (Demo: Store in localStorage and display)
    sendOTP: function(emailOrPhone, isEmail = true) {
        console.log(`📤 Attempting to send OTP to: ${emailOrPhone} (${isEmail ? 'email' : 'phone'})`);
        
        const otp = this.generateOTP();
        console.log(`🎲 Generated OTP: ${otp}`);
        
        const otpData = JSON.parse(localStorage.getItem('shopkingOTPs')) || {};
        
        // Store OTP with 5-minute expiry
        otpData[emailOrPhone] = {
            code: otp,
            expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
            verified: false
        };
        
        localStorage.setItem('shopkingOTPs', JSON.stringify(otpData));
        console.log(`💾 OTP stored in localStorage with 5-minute expiry`);
        console.log(`📋 Current OTPs:`, otpData);
        
        // In production, send via email or SMS
        // For demo, show in console and return OTP
        console.log(`📧 OTP for ${emailOrPhone}: ${otp}`);
        
        return otp;
    },

    // Verify OTP
    verifyOTP: function(emailOrPhone, inputOTP) {
        console.log(`🔍 Attempting to verify OTP for: ${emailOrPhone}`);
        console.log(`📥 Input OTP: ${inputOTP}`);
        
        const otpData = JSON.parse(localStorage.getItem('shopkingOTPs')) || {};
        const storedData = otpData[emailOrPhone];
        
        console.log(`📋 Stored OTP data:`, storedData);
        
        if (!storedData) {
            console.log(`❌ No OTP found for ${emailOrPhone}`);
            return { success: false, message: 'OTP not found. Please request a new OTP.' };
        }
        
        // Check if OTP expired
        const timeRemaining = storedData.expiresAt - Date.now();
        console.log(`⏱️ OTP expires in ${Math.round(timeRemaining / 1000)} seconds`);
        
        if (Date.now() > storedData.expiresAt) {
            delete otpData[emailOrPhone];
            localStorage.setItem('shopkingOTPs', JSON.stringify(otpData));
            console.log(`⚠️ OTP expired`);
            return { success: false, message: 'OTP expired. Please request a new OTP.' };
        }
        
        // Check if OTP matches
        console.log(`📊 Comparing: stored="${storedData.code}" vs input="${inputOTP}"`);
        if (storedData.code !== inputOTP) {
            console.log(`❌ OTP mismatch`);
            return { success: false, message: 'Invalid OTP. Please try again.' };
        }
        
        // Mark as verified
        storedData.verified = true;
        otpData[emailOrPhone] = storedData;
        localStorage.setItem('shopkingOTPs', JSON.stringify(otpData));
        console.log(`✅ OTP verified successfully`);
        
        return { success: true, message: 'OTP verified successfully!' };
    },

    // Clear OTP after use
    clearOTP: function(emailOrPhone) {
        const otpData = JSON.parse(localStorage.getItem('shopkingOTPs')) || {};
        delete otpData[emailOrPhone];
        localStorage.setItem('shopkingOTPs', JSON.stringify(otpData));
    }
};

// ========================================
// SESSION MANAGER
// ========================================

const SessionManager = {
    // Login with OTP verification
    login: function(emailOrPhone, otp) {
        // Verify OTP
        const otpResult = OTPSystem.verifyOTP(emailOrPhone, otp);
        if (!otpResult.success) {
            return { success: false, message: otpResult.message };
        }

        // Find user
        const user = UserDatabase.findByEmailOrPhone(emailOrPhone);
        if (!user) {
            return { success: false, message: 'User not found. Please register first.' };
        }

        // Create session
        const sessionData = {
            userId: user.id,
            email: user.email,
            phone: user.phone,
            firstName: user.firstName,
            lastName: user.lastName,
            loginTime: new Date().toISOString()
        };

        localStorage.setItem('currentUser', JSON.stringify(sessionData));
        localStorage.setItem('authToken', 'token_' + Date.now()); // Simple token

        // Clear OTP
        OTPSystem.clearOTP(emailOrPhone);

        return { success: true, message: 'Login successful!', user: user };
    },

    // Logout
    logout: function() {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('authToken');
    },

    // Get current user
    getCurrentUser: function() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    },

    // Check if logged in
    isLoggedIn: function() {
        return localStorage.getItem('currentUser') !== null;
    },

    // Get remembered email
    getRememberedEmail: function() {
        return localStorage.getItem('rememberedEmail') || '';
    },

    // Save remembered email
    saveRememberedEmail: function(email) {
        localStorage.setItem('rememberedEmail', email);
    }
};

// ========================================
// FORM VALIDATION
// ========================================

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    // Accept 10-digit phone numbers
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone);
}

// ========================================
// REGISTRATION FORM HANDLER
// ========================================

function handleRegisterPage() {
    const form = document.getElementById('registerForm');
    if (!form) return;

    const firstNameInput = document.getElementById('firstName');
    const lastNameInput = document.getElementById('lastName');
    const emailInput = document.getElementById('regEmail');
    const phoneInput = document.getElementById('phone');
    const otpInput = document.getElementById('otp');
    const agreeTermsCheckbox = document.getElementById('agreeTerms');
    const errorMessage = document.getElementById('errorMessage');
    const sendOtpBtn = document.getElementById('sendOtpBtn');
    const otpInputGroup = document.getElementById('otpInputGroup');
    const otpMessage = document.getElementById('otpMessage');

    let otpSent = false;
    let emailOrPhoneForOTP = '';

    // Send OTP Button
    if (sendOtpBtn) {
        sendOtpBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            const phone = phoneInput.value.trim();
            
            errorMessage.textContent = '';
            errorMessage.style.display = 'none';

            // Validate email and phone
            if (!email) {
                errorMessage.textContent = '❌ Email is required';
                errorMessage.style.display = 'block';
                return;
            }

            if (!validateEmail(email)) {
                errorMessage.textContent = '❌ Invalid email format';
                errorMessage.style.display = 'block';
                return;
            }

            if (!phone) {
                errorMessage.textContent = '❌ Phone number is required';
                errorMessage.style.display = 'block';
                return;
            }

            if (!validatePhone(phone)) {
                errorMessage.textContent = '❌ Phone must be 10 digits';
                errorMessage.style.display = 'block';
                return;
            }

            // Check if email already exists
            if (UserDatabase.findByEmail(email)) {
                errorMessage.textContent = '❌ Email already registered';
                errorMessage.style.display = 'block';
                return;
            }

            // Check if phone already exists
            if (UserDatabase.findByPhone(phone)) {
                errorMessage.textContent = '❌ Phone number already registered';
                errorMessage.style.display = 'block';
                return;
            }

            // Generate and send OTP
            const otp = OTPSystem.sendOTP(email, true);
            emailOrPhoneForOTP = email;
            otpSent = true;

            // Show OTP input
            otpInputGroup.style.display = 'block';
            otpMessage.style.display = 'block';
            otpMessage.textContent = `✅ OTP sent to ${email}\n📱 Check your email for the 6-digit code\n🔍 Demo: OTP is ${otp}`;
            otpMessage.style.whiteSpace = 'pre-wrap';
            
            sendOtpBtn.textContent = 'Resend OTP';
            errorMessage.style.display = 'none';
        });
    }

    // Form Submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const firstName = firstNameInput.value.trim();
        const lastName = lastNameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        const otp = otpInput.value.trim();
        const agreeTerms = agreeTermsCheckbox.checked;

        errorMessage.textContent = '';
        errorMessage.style.display = 'none';

        // Validation
        if (!firstName || !lastName) {
            errorMessage.textContent = '❌ First and last names are required';
            errorMessage.style.display = 'block';
            return;
        }

        if (!otpSent) {
            errorMessage.textContent = '❌ Please send OTP first';
            errorMessage.style.display = 'block';
            return;
        }

        if (!otp || otp.length !== 6) {
            errorMessage.textContent = '❌ Please enter a valid 6-digit OTP';
            errorMessage.style.display = 'block';
            return;
        }

        if (!agreeTerms) {
            errorMessage.textContent = '❌ You must agree to Terms & Conditions';
            errorMessage.style.display = 'block';
            return;
        }

        // Verify OTP
        const otpResult = OTPSystem.verifyOTP(email, otp);
        if (!otpResult.success) {
            errorMessage.textContent = '❌ ' + otpResult.message;
            errorMessage.style.display = 'block';
            return;
        }

        // Register user
        const newUser = UserDatabase.addUser({
            firstName: firstName,
            lastName: lastName,
            email: email,
            phone: phone
        });

        // Show success message
        errorMessage.textContent = '✅ Account created successfully! Redirecting to login...';
        errorMessage.style.display = 'block';
        errorMessage.style.color = '#28a745';
        errorMessage.style.backgroundColor = '#d4edda';
        errorMessage.style.borderColor = '#28a745';

        // Redirect to login
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    });
}

// ========================================
// LOGIN FORM HANDLER
// ========================================

function handleLoginPage() {
    const form = document.getElementById('loginForm');
    if (!form) return;

    const emailTab = document.getElementById('emailTab');
    const phoneTab = document.getElementById('phoneTab');
    const emailInput = document.getElementById('loginEmail');
    const phoneInput = document.getElementById('loginPhone');
    const sendOtpBtn = document.getElementById('sendOtpBtnLogin');
    const submitBtn = document.getElementById('submitLoginBtn');
    const otpInputGroup = document.getElementById('otpInputGroupLogin');
    const otpInput = document.getElementById('loginOtp');
    const rememberMeCheckbox = document.getElementById('rememberMe');
    const errorMessage = document.getElementById('errorMessage');
    const otpMessage = document.getElementById('otpMessage');

    let currentTab = 'email'; // 'email' or 'phone'
    let otpSent = false;
    let emailOrPhoneForOTP = '';

    // Tab switching
    if (emailTab) {
        emailTab.addEventListener('click', function(e) {
            e.preventDefault();
            currentTab = 'email';
            emailInput.style.display = 'block';
            phoneInput.style.display = 'none';
            phoneInput.value = '';
            emailTab.style.borderColor = '#0066cc';
            emailTab.style.color = '#0066cc';
            emailTab.style.backgroundColor = 'white';
            phoneTab.style.borderColor = '#ccc';
            phoneTab.style.color = '#666';
            phoneTab.style.backgroundColor = 'white';
            otpInputGroup.style.display = 'none';
            otpSent = false;
            errorMessage.textContent = '';
            errorMessage.style.display = 'none';
        });
    }

    if (phoneTab) {
        phoneTab.addEventListener('click', function(e) {
            e.preventDefault();
            currentTab = 'phone';
            emailInput.style.display = 'none';
            phoneInput.style.display = 'block';
            emailInput.value = '';
            phoneTab.style.borderColor = '#0066cc';
            phoneTab.style.color = '#0066cc';
            phoneTab.style.backgroundColor = 'white';
            emailTab.style.borderColor = '#ccc';
            emailTab.style.color = '#666';
            emailTab.style.backgroundColor = 'white';
            otpInputGroup.style.display = 'none';
            otpSent = false;
            errorMessage.textContent = '';
            errorMessage.style.display = 'none';
        });
    }

    // Send OTP
    if (sendOtpBtn) {
        sendOtpBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log(`%c📤 Send OTP Button Clicked (${currentTab} tab)`, 'color: #0066cc; font-weight: bold;');

            errorMessage.textContent = '';
            errorMessage.style.display = 'none';
            errorMessage.style.color = '';
            errorMessage.style.backgroundColor = '';
            errorMessage.style.borderColor = '';

            let emailOrPhone = '';

            if (currentTab === 'email') {
                emailOrPhone = emailInput.value.trim();
                console.log(`📧 Email entered: "${emailOrPhone}"`);
                
                if (!emailOrPhone) {
                    console.log(`❌ Email is empty`);
                    errorMessage.textContent = '❌ Please enter your email';
                    errorMessage.style.display = 'block';
                    errorMessage.style.color = '#c0392b';
                    errorMessage.style.backgroundColor = '#ffe6e6';
                    errorMessage.style.borderColor = '#e74c3c';
                    return;
                }
                if (!validateEmail(emailOrPhone)) {
                    console.log(`❌ Invalid email format`);
                    errorMessage.textContent = '❌ Invalid email format';
                    errorMessage.style.display = 'block';
                    errorMessage.style.color = '#c0392b';
                    errorMessage.style.backgroundColor = '#ffe6e6';
                    errorMessage.style.borderColor = '#e74c3c';
                    return;
                }
            } else {
                emailOrPhone = phoneInput.value.trim();
                console.log(`📱 Phone entered: "${emailOrPhone}"`);
                
                if (!emailOrPhone) {
                    console.log(`❌ Phone is empty`);
                    errorMessage.textContent = '❌ Please enter your phone number';
                    errorMessage.style.display = 'block';
                    errorMessage.style.color = '#c0392b';
                    errorMessage.style.backgroundColor = '#ffe6e6';
                    errorMessage.style.borderColor = '#e74c3c';
                    return;
                }
                if (!validatePhone(emailOrPhone)) {
                    console.log(`❌ Invalid phone format`);
                    errorMessage.textContent = '❌ Phone must be 10 digits';
                    errorMessage.style.display = 'block';
                    errorMessage.style.color = '#c0392b';
                    errorMessage.style.backgroundColor = '#ffe6e6';
                    errorMessage.style.borderColor = '#e74c3c';
                    return;
                }
            }

            // Find user
            console.log(`🔍 Searching for user...`);
            const user = UserDatabase.findByEmailOrPhone(emailOrPhone);
            console.log(`👤 User found:`, user);
            
            if (!user) {
                console.log(`❌ User not found`);
                errorMessage.textContent = '❌ User not found. Please register first.';
                errorMessage.style.display = 'block';
                errorMessage.style.color = '#c0392b';
                errorMessage.style.backgroundColor = '#ffe6e6';
                errorMessage.style.borderColor = '#e74c3c';
                return;
            }

            // Send OTP
            console.log(`📨 Sending OTP...`);
            const otp = OTPSystem.sendOTP(emailOrPhone, currentTab === 'email');
            emailOrPhoneForOTP = emailOrPhone;
            otpSent = true;

            // Show OTP input and submit button
            otpInputGroup.style.display = 'block';
            submitBtn.style.display = 'block';
            sendOtpBtn.textContent = 'Resend OTP';

            otpMessage.style.display = 'block';
            otpMessage.textContent = `✅ OTP sent successfully!\n📱 Check your ${currentTab === 'email' ? 'email' : 'SMS'} for the 6-digit code\n🔍 Demo: OTP is ${otp}`;
            otpMessage.style.whiteSpace = 'pre-wrap';
            console.log(`%c✅ OTP ${otp} sent to ${emailOrPhone}`, 'color: green; font-weight: bold;');
        });
    }

    // Form Submission (Verify OTP)
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        if (!otpSent) {
            errorMessage.textContent = '❌ Please send OTP first';
            errorMessage.style.display = 'block';
            errorMessage.style.color = '#c0392b';
            errorMessage.style.backgroundColor = '#ffe6e6';
            errorMessage.style.borderColor = '#e74c3c';
            return;
        }

        const otp = otpInput.value.trim();

        if (!otp || otp.length !== 6) {
            errorMessage.textContent = '❌ Please enter a valid 6-digit OTP';
            errorMessage.style.display = 'block';
            errorMessage.style.color = '#c0392b';
            errorMessage.style.backgroundColor = '#ffe6e6';
            errorMessage.style.borderColor = '#e74c3c';
            return;
        }

        // Login with OTP
        const loginResult = SessionManager.login(emailOrPhoneForOTP, otp);

        if (!loginResult.success) {
            errorMessage.textContent = '❌ ' + loginResult.message;
            errorMessage.style.display = 'block';
            errorMessage.style.color = '#c0392b';
            errorMessage.style.backgroundColor = '#ffe6e6';
            errorMessage.style.borderColor = '#e74c3c';
            return;
        }

        // Save remembered email
        if (rememberMeCheckbox.checked && currentTab === 'email') {
            SessionManager.saveRememberedEmail(emailOrPhoneForOTP);
        }

        // Success
        errorMessage.textContent = '✅ Login successful! Redirecting...';
        errorMessage.style.display = 'block';
        errorMessage.style.color = '#28a745';
        errorMessage.style.backgroundColor = '#d4edda';
        errorMessage.style.borderColor = '#28a745';

        updateNavbarWithUser();

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });
}

// ========================================
// NAVBAR & UI INTEGRATION
// ========================================

function updateNavbarWithUser() {
    const authButtonsDiv = document.getElementById('authButtons');
    if (!authButtonsDiv) return;

    if (SessionManager.isLoggedIn()) {
        const currentUser = SessionManager.getCurrentUser();
        const initials = (currentUser.firstName.charAt(0) + currentUser.lastName.charAt(0)).toUpperCase();

        authButtonsDiv.innerHTML = `
            <div class="user-dropdown" style="position: relative;">
                <button class="user-avatar" id="userAvatarBtn" style="
                    width: 40px; 
                    height: 40px; 
                    border-radius: 50%; 
                    background: linear-gradient(135deg, #0066cc, #0052a3); 
                    color: white; 
                    border: none; 
                    cursor: pointer; 
                    font-weight: bold; 
                    font-size: 16px;
                ">
                    ${initials}
                </button>
                <div class="user-menu" id="userMenu" style="
                    display: none;
                    position: absolute;
                    right: 0;
                    top: 50px;
                    background: white;
                    border: 1px solid #ddd;
                    border-radius: 8px;
                    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                    min-width: 200px;
                    z-index: 1000;
                ">
                    <div style="padding: 12px 16px; border-bottom: 1px solid #eee;">
                        <p style="margin: 0; font-weight: bold; color: #333;">${currentUser.firstName} ${currentUser.lastName}</p>
                        <p style="margin: 4px 0 0 0; font-size: 12px; color: #666;">${currentUser.email}</p>
                    </div>
                    <button onclick="logout()" style="
                        width: 100%;
                        padding: 10px 16px;
                        border: none;
                        background: none;
                        text-align: left;
                        cursor: pointer;
                        color: #d32f2f;
                        font-weight: bold;
                        border-radius: 0 0 8px 8px;
                    ">
                        🚪 Logout
                    </button>
                </div>
            </div>
        `;

        // Toggle user menu
        document.getElementById('userAvatarBtn').addEventListener('click', function() {
            const userMenu = document.getElementById('userMenu');
            userMenu.style.display = userMenu.style.display === 'none' ? 'block' : 'none';
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            const userMenu = document.getElementById('userMenu');
            if (userMenu && !e.target.closest('.user-dropdown')) {
                userMenu.style.display = 'none';
            }
        });
    }
}

// Logout function
function logout() {
    SessionManager.logout();
    updateNavbarWithUser();
    window.location.href = 'index.html';
}

// Social login stubs
function loginWithGoogle() {
    alert('🔵 Google login - Demo only');
}

function loginWithFacebook() {
    alert('👍 Facebook login - Demo only');
}

function registerWithGoogle() {
    alert('🔵 Google registration - Demo only');
}

function registerWithFacebook() {
    alert('👍 Facebook registration - Demo only');
}

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('%c🔐 ShopKing Authentication System Initialized', 'color: #0066cc; font-size: 14px; font-weight: bold;');
    
    // Initialize database
    UserDatabase.init();
    console.log('✅ UserDatabase initialized');
    console.log('📊 Loaded users:', JSON.parse(localStorage.getItem('shopkingUsers') || '[]').length);

    // Handle registration page
    handleRegisterPage();
    console.log('📝 Registration page handler loaded');

    // Handle login page
    handleLoginPage();
    console.log('🔑 Login page handler loaded');

    // Update navbar with user
    updateNavbarWithUser();
    console.log('🎨 Navbar updated');

    // Save cart for user on page unload
    window.addEventListener('beforeunload', function() {
        if (SessionManager.isLoggedIn()) {
            const currentUser = SessionManager.getCurrentUser();
            const cart = JSON.parse(localStorage.getItem('shopkingCart')) || [];
            localStorage.setItem('cart_' + currentUser.userId, JSON.stringify(cart));
        }
    });

    console.log('%c✨ All systems ready! Test with:', 'color: green; font-weight: bold;');
    console.log('📧 Email: john@example.com or jane@example.com');
    console.log('📱 Phone: 9876543210 or 9876543211');
});
