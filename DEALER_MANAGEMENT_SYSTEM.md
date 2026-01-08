# ShopKing Dealer Management System

## Overview

The Dealer Management System is a multi-vendor marketplace feature that allows different dealers/sellers to list and sell products on ShopKing. All dealers must be authorized by the admin to ensure quality and trustworthiness.

---

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│              ShopKing Marketplace                        │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Dealer 1   │  │   Dealer 2   │  │   Dealer N   │  │
│  │  (Approved)  │  │  (Approved)  │  │  (Approved)  │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  │
│         │                 │                  │          │
│         └─────────────────┼──────────────────┘          │
│                           │                             │
│                    ┌──────▼──────┐                      │
│                    │  Products   │                      │
│                    │  Database   │                      │
│                    └──────┬──────┘                      │
│                           │                             │
│                    ┌──────▼──────┐                      │
│                    │   Deals &   │                      │
│                    │   Offers    │                      │
│                    └──────┬──────┘                      │
│                           │                             │
│         ┌─────────────────┼─────────────────┐          │
│         │                 │                 │          │
│   ┌─────▼──────┐  ┌──────▼────┐  ┌────────▼───┐      │
│   │ Customers  │  │   Admin    │  │  Dashboard │      │
│   │ (Browsing) │  │(Approval)  │  │ (Reports)  │      │
│   └────────────┘  └───────────┘  └────────────┘      │
│                                                        │
└─────────────────────────────────────────────────────────┘
```

---

## Database Schema

### 1. Dealers Table
```sql
CREATE TABLE dealers (
    dealer_id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    business_name VARCHAR(255) NOT NULL,
    owner_name VARCHAR(255) NOT NULL,
    contact_phone VARCHAR(20),
    business_address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    zip_code VARCHAR(10),
    status ENUM('pending', 'approved', 'suspended', 'rejected'),
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    approval_date TIMESTAMP NULL,
    approved_by INT NULL, -- Admin ID
    tax_id VARCHAR(50),
    bank_account VARCHAR(20),
    commission_percentage DECIMAL(5,2) DEFAULT 15,
    rating DECIMAL(3,2) DEFAULT 0,
    total_sales DECIMAL(12,2) DEFAULT 0,
    FOREIGN KEY (approved_by) REFERENCES admins(admin_id)
);
```

### 2. Products Table
```sql
CREATE TABLE products (
    product_id INT PRIMARY KEY AUTO_INCREMENT,
    dealer_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    original_price DECIMAL(10,2),
    quantity INT DEFAULT 0,
    image_url VARCHAR(500),
    status ENUM('pending', 'approved', 'rejected', 'inactive'),
    rating DECIMAL(3,2) DEFAULT 0,
    review_count INT DEFAULT 0,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    approved_date TIMESTAMP NULL,
    approved_by INT NULL, -- Admin ID
    FOREIGN KEY (dealer_id) REFERENCES dealers(dealer_id),
    FOREIGN KEY (approved_by) REFERENCES admins(admin_id)
);
```

### 3. Deals Table
```sql
CREATE TABLE deals (
    deal_id INT PRIMARY KEY AUTO_INCREMENT,
    dealer_id INT NOT NULL,
    product_id INT NOT NULL,
    discount_type ENUM('percentage', 'fixed'),
    discount_value DECIMAL(10,2) NOT NULL,
    deal_price DECIMAL(10,2),
    start_date TIMESTAMP,
    end_date TIMESTAMP,
    max_discount_percent DECIMAL(5,2) DEFAULT 50, -- Max 50% discount
    status ENUM('pending', 'approved', 'active', 'expired', 'rejected'),
    reason_for_rejection TEXT,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    approved_date TIMESTAMP NULL,
    approved_by INT NULL, -- Admin ID
    FOREIGN KEY (dealer_id) REFERENCES dealers(dealer_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id),
    FOREIGN KEY (approved_by) REFERENCES admins(admin_id)
);
```

### 4. Admins Table
```sql
CREATE TABLE admins (
    admin_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('super_admin', 'moderator'),
    permissions JSON,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL
);
```

### 5. Admin Actions Log
```sql
CREATE TABLE admin_actions (
    action_id INT PRIMARY KEY AUTO_INCREMENT,
    admin_id INT NOT NULL,
    action_type VARCHAR(50),
    target_type ENUM('product', 'deal', 'dealer'),
    target_id INT,
    action_status ENUM('approved', 'rejected'),
    notes TEXT,
    action_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (admin_id) REFERENCES admins(admin_id)
);
```

---

## User Workflows

### A. Dealer Registration & Approval Flow

```
1. Dealer Signup
   └─ Enter business details
   └─ Email verification
   └─ Status: PENDING

2. Admin Review
   ├─ Verify business information
   ├─ Check tax ID
   ├─ Verify bank account
   └─ Approve or Reject

3. If Approved
   ├─ Status: APPROVED
   ├─ Send approval email
   └─ Grant dashboard access

4. If Rejected
   ├─ Status: REJECTED
   ├─ Send rejection email with reason
   └─ Dealer can re-apply after 30 days
```

### B. Product Submission & Approval Flow

```
1. Dealer Submits Product
   ├─ Fill product details (name, price, description)
   ├─ Upload images
   ├─ Set category
   └─ Status: PENDING

2. Admin Review
   ├─ Check product quality
   ├─ Verify product description
   ├─ Check for violations
   └─ Approve or Reject

3. If Approved
   ├─ Status: APPROVED
   ├─ Product visible to customers
   ├─ Update "Deal of the Day" if selected
   └─ Send approval notification to dealer

4. If Rejected
   ├─ Status: REJECTED
   ├─ Send rejection reason to dealer
   └─ Dealer can edit and resubmit

5. Product Active
   ├─ Visible in category search
   ├─ Can be added to trending
   ├─ Can be recommended to customers
   └─ Available for purchase
```

### C. Deal Creation & Approval Flow

```
1. Dealer Creates Deal
   ├─ Select product
   ├─ Set discount (% or fixed amount)
   ├─ Set start and end date
   ├─ System validates:
   │  ├─ Discount ≤ Max allowed (50%)
   │  ├─ Deal price > 0
   │  └─ Product status = APPROVED
   └─ Status: PENDING

2. Admin Review
   ├─ Check discount percentage
   ├─ Verify promotional campaign
   ├─ Check conflict with other deals
   └─ Approve or Reject

3. If Approved
   ├─ Status: APPROVED
   ├─ Becomes ACTIVE at start_date
   ├─ Update "Deal of the Day" pool
   └─ Send confirmation to dealer

4. If Rejected
   ├─ Status: REJECTED
   ├─ Reason provided to dealer
   └─ Dealer can modify and resubmit

5. Deal Active
   ├─ Discount applied to product price
   ├─ Eligible for "Deal of the Day"
   ├─ Eligible for "Deals For You"
   └─ Auto-expires at end_date
```

---

## Admin Dashboard Features

### 1. Pending Approvals
- List of products awaiting approval
- List of deals awaiting approval
- List of new dealers awaiting approval
- Filter by category, dealer, date
- Quick approve/reject buttons

### 2. Product Management
- View all products from all dealers
- Search and filter products
- Edit product details
- Suspend/delete problematic products
- View product performance metrics

### 3. Deal Management
- View all active and pending deals
- Edit deal parameters
- Set maximum allowed discount percentage
- Monitor deal performance
- Track deal revenue

### 4. Dealer Management
- View all registered dealers
- Check dealer performance metrics
- View dealer's total sales
- Monitor dealer ratings
- Suspend dealers with violations
- View dealer verification documents

### 5. Reports & Analytics
- Total sales by dealer
- Most popular products
- Deal performance analysis
- Revenue attribution by dealer
- Customer review analysis
- Trending categories

### 6. Configuration
- Set platform-wide policies
- Set maximum discount limits
- Set commission percentages per dealer
- Configure approval workflows
- Set notification templates

---

## Dealer Dashboard Features

### 1. Product Management
- Add new products
- Edit existing products
- View product status (pending/approved/rejected)
- View sales and review metrics
- Bulk upload products
- Manage inventory

### 2. Deal Management
- Create new deals
- Edit pending deals
- View deal status and performance
- Set deal duration
- Monitor deal performance

### 3. Sales & Orders
- View daily/weekly/monthly sales
- View order details
- Track commission calculations
- Download invoices
- View customer reviews

### 4. Performance Metrics
- Seller rating
- Total sales amount
- Number of products
- Number of deals
- Customer satisfaction score
- Return rate

### 5. Account Settings
- Update business information
- Change password
- View verification documents
- Update banking information
- View payment history

---

## Commission & Payment System

### Commission Structure
```
Base Commission: 15% (configurable per dealer)
Payment Frequency: Monthly
Minimum Payout: ₹1000

Commission Calculation:
Net Sale = Product Price - Returns
Commission = Net Sale × Commission Percentage
Final Payment = Commission - Chargebacks
```

### Payment Flow
```
1. Customer purchases product
2. Payment goes to ShopKing account
3. ShopKing holds payment for 7 days (handling returns)
4. If no issues, payment confirmed
5. Monthly settlement:
   ├─ Calculate commission
   ├─ Deduct chargebacks
   ├─ Transfer to dealer bank account
   └─ Send payment report
```

---

## Quality Control Measures

### 1. Product Approval Criteria
- ✓ Product name clearly describes the item
- ✓ Price is reasonable
- ✓ Description is accurate and complete
- ✓ Images are clear and relevant
- ✓ No prohibited items
- ✓ No violations of trademark/copyright

### 2. Deal Approval Criteria
- ✓ Discount percentage ≤ Maximum allowed
- ✓ Deal duration is reasonable
- ✓ No false claims
- ✓ Product is in stock
- ✓ Product status is APPROVED
- ✓ No conflicting deals

### 3. Dealer Suspension Reasons
- ✗ Multiple rejected products
- ✗ False product descriptions
- ✗ Prohibited items
- ✗ Customer complaints
- ✗ Payment fraud
- ✗ Violation of policies

---

## Security Features

### 1. Dealer Account Security
- Two-factor authentication
- Password strength requirements
- Session timeout after 30 minutes
- IP whitelisting option
- Activity logging

### 2. Product Image Security
- Scan for malware
- Check image dimensions
- Verify file format
- Remove EXIF data
- Store securely

### 3. Transaction Security
- SSL/TLS encryption
- PCI DSS compliance
- Fraud detection system
- Chargeback protection
- Secure payment gateway

### 4. Data Protection
- Regular backups
- Data encryption
- Access control
- Audit trails
- GDPR compliance

---

## Dispute Resolution

### Customer-Dealer Disputes
```
1. Customer files complaint
2. Dealer given 48 hours to respond
3. If unresolved:
   ├─ Admin reviews evidence
   ├─ Admin makes decision
   └─ Refund if customer wins
4. Multiple losses lead to dealer suspension
```

### Process Steps
1. Customer initiates complaint
2. Automatic notification to dealer
3. Dealer can respond with evidence
4. Admin reviews both sides
5. Admin makes final decision
6. Payment adjustment if needed
7. Complaint closed

---

## Performance Metrics & KPIs

### For Platform
- Total GMV (Gross Merchandise Value)
- Number of active dealers
- Number of approved products
- Average product approval time
- Revenue from commissions

### For Each Dealer
- Total sales volume
- Average order value
- Customer satisfaction rating
- Return rate
- On-time delivery rate
- Product approval rate

---

## Future Enhancements

1. **AI-Based Fraud Detection**
   - Detect suspicious products
   - Flag unusual pricing
   - Identify counterfeit products

2. **Automated Approvals**
   - ML-based product quality scoring
   - Auto-approve low-risk products
   - Auto-flag suspicious products

3. **Inventory Management**
   - Real-time stock sync
   - Auto-deactivate out-of-stock
   - Predictive restocking

4. **Marketing Tools**
   - Promotional templates
   - Social media integration
   - Email campaign tools

5. **Analytics Dashboard**
   - Predictive analytics
   - Trend forecasting
   - Competitor analysis

6. **Mobile Apps**
   - Dealer app for easy management
   - Admin app for quick approvals
   - Enhanced customer experience

---

## Implementation Checklist

- [ ] Create database schema
- [ ] Build dealer registration system
- [ ] Build admin approval interface
- [ ] Create dealer dashboard
- [ ] Implement payment system
- [ ] Build product approval workflow
- [ ] Build deal approval workflow
- [ ] Create admin reports
- [ ] Implement security measures
- [ ] Add audit logging
- [ ] Test all workflows
- [ ] Deploy to production

---

## Support & Contact

For dealer support:
- Email: dealers@shopking.com
- Phone: +91-XXX-XXX-XXXX
- Support hours: 9 AM - 6 PM IST (Monday-Friday)

For admin support:
- Internal Slack channel: #admin-support
- Email: admin@shopking.com

---

**Last Updated:** January 8, 2026  
**Version:** 1.0 - Complete Dealer System Documentation  
**Status:** ✅ Ready for Development
