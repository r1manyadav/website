📋 OTP LOGIN DEBUGGING GUIDE
============================

🔍 HOW TO DEBUG OTP ISSUES:

1. OPEN BROWSER CONSOLE (Press F12)
   - Go to Console tab
   - Look for messages starting with 📧 📱 🔍 etc.

2. WHAT TO LOOK FOR:
   
   ✅ SUCCESS Flow:
   - "🔐 ShopKing Authentication System Initialized"
   - "✅ UserDatabase initialized"
   - "🔑 Login page handler loaded"
   - "📤 Send OTP Button Clicked"
   - "✅ OTP [6-digit] sent to [email/phone]"
   
   ❌ ERROR Flow (Check these):
   - "Email is empty" → User didn't enter email
   - "Invalid email format" → Email validation failed
   - "User not found" → Email/phone not registered
   - "No OTP found" → User trying to verify without sending OTP
   - "OTP expired" → OTP was generated more than 5 minutes ago
   - "OTP mismatch" → User entered wrong code

3. DEMO CREDENTIALS TO USE:
   📧 Email: john@example.com
   📱 Phone: 9876543210
   
   OR
   
   📧 Email: jane@example.com
   📱 Phone: 9876543211

4. STEP-BY-STEP LOGIN TEST:

   Step 1: Open login.html
   - Go to Browser Console (F12)
   - Should see initialization messages
   
   Step 2: Select Email Tab (default)
   - Enter: john@example.com
   - Click: "Send OTP"
   - Check Console for: "✅ OTP [6-digit] sent to john@example.com"
   - On page: Should show "OTP is [6-digit]" message
   
   Step 3: Copy the OTP
   - From console or from the page message
   - Example: 123456
   
   Step 4: Enter OTP
   - Paste OTP into "Enter OTP" field
   - Should be 6 digits
   
   Step 5: Click "Verify OTP & Sign In"
   - Check Console for: "✅ OTP verified successfully"
   - Should redirect to index.html
   - Should see user avatar with initials (JD for John Doe)

5. COMMON ISSUES & SOLUTIONS:

   Issue: "OTP not showing"
   Solution:
   - Check if email/phone was entered
   - Check if user exists (use demo accounts)
   - Open console (F12) and look for error messages
   - Make sure to click "Send OTP" button
   
   Issue: "OTP verification fails"
   Solution:
   - Make sure you copied the OTP correctly
   - OTP must be exactly 6 digits
   - OTP expires after 5 minutes (check console for remaining time)
   - Make sure you're entering the same email/phone you sent OTP to
   
   Issue: "User not found"
   Solution:
   - Use demo accounts: john@example.com or jane@example.com
   - Or create new account via register.html first
   - Check console to confirm user was loaded
   
   Issue: "Blank page or no response"
   Solution:
   - Open Browser Console (F12)
   - Check for JavaScript errors (red messages)
   - Look for initialization messages
   - Try refreshing page (Ctrl+R)

6. CHECKING LOCALSTORAGE:

   In Browser Console, type:
   
   // View all users
   console.log(JSON.parse(localStorage.getItem('shopkingUsers')))
   
   // View stored OTPs
   console.log(JSON.parse(localStorage.getItem('shopkingOTPs')))
   
   // View current logged-in user
   console.log(JSON.parse(localStorage.getItem('currentUser')))

7. QUICK TEST COMMANDS (Paste in Console):

   // Test OTP generation
   OTPSystem.generateOTP()
   
   // Send OTP to test email
   OTPSystem.sendOTP('john@example.com')
   
   // Check stored OTPs
   JSON.parse(localStorage.getItem('shopkingOTPs'))
   
   // Find user
   UserDatabase.findByEmailOrPhone('john@example.com')
   
   // Check current user
   SessionManager.getCurrentUser()

8. FILE LOCATIONS:

   Main Auth File: js/auth.js
   Login Page: login.html
   Register Page: register.html
   Test Page: test-otp.html
   
   All files have detailed logging enabled.

9. BROWSER CONSOLE EMOJI GUIDE:

   📧 = Email operation
   📱 = Phone operation
   🔑 = Key/authentication
   🔍 = Search/lookup
   📤 = Send/upload
   📥 = Receive/input
   ✅ = Success
   ❌ = Error
   ⚠️ = Warning
   💾 = Storage
   ⏱️ = Time/expiry
   🔐 = Security/OTP
   🎲 = Random/generation
   📋 = Data
   👤 = User
   📨 = Message/notification

10. ENABLE DETAILED LOGGING:

    If issues persist, the code now logs:
    - Every button click
    - Every validation
    - Every database query
    - Every OTP generation/verification
    - Every state change
    
    All with clear emoji indicators for easy scanning.

✨ READY TO TEST! Open login.html and check browser console (F12) for detailed logs.
