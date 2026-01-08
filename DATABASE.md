DATABASE DOCUMENTATION - ShopKing
==================================

📊 DATABASE STRUCTURE
=====================

The ShopKing website uses localStorage (browser-based database) for:
1. User Accounts
2. Shopping Cart
3. Session Management

---

🗄️ USERS DATABASE
==================

Storage Key: "shopkingUsers"
Format: JSON Array

User Object Structure:
{
    "id": 1234567890,                    // Unique timestamp-based ID
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1 234 567 8900",
    "password": "Test123",               // Note: Currently stored as plain text
    "agreeNewsletter": true,
    "role": "customer",
    "createdAt": "2026-01-07T10:30:00.000Z"
}

Location: browser's localStorage
Access Method: UserDatabase.js functions
Size Limit: ~5-10MB per domain

---

📋 USER DATABASE FUNCTIONS
===========================

UserDatabase.init()
- Initializes the database on page load
- Creates empty users array if it doesn't exist

UserDatabase.addUser(user)
- Adds a new user to the database
- Assigns unique ID and creation date
- Returns the created user object

UserDatabase.getAllUsers()
- Retrieves all registered users
- Returns array of user objects

UserDatabase.findByEmail(email)
- Searches for user by email address
- Returns user object or null

UserDatabase.verifyCredentials(email, password)
- Validates login credentials
- Returns user object if valid, null if invalid

UserDatabase.updateUser(id, updates)
- Updates specific user properties
- Returns updated user object

---

👤 SESSION MANAGEMENT
======================

Storage Key: "currentUser"
Format: JSON Object (same as User, but without password)

SessionManager.login(user, rememberMe)
- Stores current user in localStorage
- Optional "Remember Me" functionality
- Stores email if rememberMe is true

SessionManager.logout()
- Clears current user from memory
- Removes shopping cart
- Redirects to home page

SessionManager.getCurrentUser()
- Returns currently logged-in user object
- Returns null if no user is logged in

SessionManager.isLoggedIn()
- Boolean check if user is logged in
- Returns true/false

---

🛒 SHOPPING CART STORAGE
=========================

Storage Keys:
- "shopkingCart" (for guest users)
- "cart_[userId]" (for logged-in users)

Cart Item Structure:
{
    "id": 1,
    "name": "Wireless Headphones",
    "price": 79.99,
    "image": "🎧",
    "quantity": 2
}

Cart is automatically saved to localStorage whenever:
- Items are added
- Items are removed
- Quantities are updated

---

📊 DEMO ACCOUNTS (FOR TESTING)
==============================

Email: john@example.com
Password: Test123

Email: jane@example.com
Password: Test123

These demo accounts are created automatically on first page load.

---

🔐 SECURITY NOTES
=================

⚠️ IMPORTANT: This is a DEMO implementation using localStorage.

For Production Websites, you MUST:

1. ✅ Use a Real Backend Server (Node.js, Python, PHP, etc.)
2. ✅ Implement Proper Database (MongoDB, MySQL, PostgreSQL, etc.)
3. ✅ Hash Passwords (bcrypt, argon2, etc.)
4. ✅ Use HTTPS Only
5. ✅ Implement JWT or Session Tokens
6. ✅ Add CORS Protection
7. ✅ Validate Input Server-Side
8. ✅ Never Store Sensitive Data in localStorage
9. ✅ Implement Rate Limiting
10. ✅ Add Two-Factor Authentication

---

🔄 DATA FLOW
============

REGISTRATION:
1. User fills registration form
2. Validation (email, password strength, etc.)
3. Check if email already exists
4. Create user object
5. Add to UserDatabase
6. Auto-login user
7. Store session
8. Redirect to home

LOGIN:
1. User enters email and password
2. Verify credentials via UserDatabase
3. Store user session if valid
4. Load user's cart
5. Update navbar with user info
6. Redirect to home

LOGOUT:
1. Clear current user session
2. Clear shopping cart
3. Reset navbar to show login buttons
4. Redirect to home

---

💾 EXPORT/IMPORT DATA
======================

Export User Data:
```javascript
const users = JSON.parse(localStorage.getItem('shopkingUsers'));
console.log(users);
```

Export Current User:
```javascript
const currentUser = JSON.parse(localStorage.getItem('currentUser'));
console.log(currentUser);
```

Export Cart:
```javascript
const cart = JSON.parse(localStorage.getItem('shopkingCart'));
console.log(cart);
```

---

📈 DATABASE STATISTICS
=======================

Max Storage: ~5-10MB per browser/domain
Current Usage: Minimal (a few KB per user)
User Count: Can store thousands of users
Retention: Persistent until manually cleared

To Clear All Data:
```javascript
localStorage.clear();
```

To Clear Specific Data:
```javascript
localStorage.removeItem('shopkingUsers');
localStorage.removeItem('currentUser');
localStorage.removeItem('shopkingCart');
```

---

🎯 NEXT STEPS FOR PRODUCTION
=============================

1. BACKEND SETUP
   - Create API endpoints for auth
   - Set up database server
   - Implement JWT authentication

2. DATABASE MIGRATION
   - Replace localStorage with real DB
   - Migrate user data
   - Set up data backups

3. SECURITY IMPLEMENTATION
   - Hash all passwords
   - Enable HTTPS
   - Add input validation
   - Implement rate limiting

4. ADDITIONAL FEATURES
   - Email verification
   - Password reset
   - Two-factor authentication
   - User profiles
   - Order history
   - Payment processing

---

📞 TROUBLESHOOTING
==================

Issue: Users can't login
Solution: Check browser's localStorage is enabled
        Verify user exists in database
        Check email/password case sensitivity

Issue: Cart data lost after logout
Solution: This is intentional for security
         Cart is restored when user logs back in

Issue: Demo accounts missing
Solution: They auto-create on first page load
         Check browser console for messages

Issue: localStorage full
Solution: Clear old data or upgrade storage
         In production, use server-side storage

---

Created: January 7, 2026
Version: 1.0
Status: Demo/Development
