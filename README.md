# ShopKing - E-Commerce Website

A modern, fully-functional e-commerce shopping website built with HTML, CSS, and JavaScript.

## Quick Start

1. Open `index.html` in your web browser
2. Browse and add products to your cart
3. View your cart, checkout, and complete your purchase

## Features

- ✨ **Deal of the Day** - Limited time exclusive deals with countdown timer
- 🎁 **Deals For You** - Personalized product recommendations
- 🔥 **Trending Products** - Most popular items sorted by rating
- 🛒 Shopping cart with local storage persistence
- 🔍 Advanced filtering and sorting options
- 📦 Checkout with form validation
- 📱 Fully responsive design for all devices
- 🎯 Product detail modal view
- 💰 Order total with tax and shipping calculations
- 🏢 **Dealer Management System** - Different dealers can list products (requires admin authorization)
- ⭐ **Category-based Shopping** - Click on categories to view products by category

## Pages Included

- `index.html` - Home page with Deal of the Day, Recommendations, Trending Products, and Categories
- `products.html` - Products with filters and sorting
- `cart.html` - Shopping cart management
- `checkout.html` - Checkout with payment form
- `about.html` - About ShopKing page
- `contact.html` - Contact form

## Files Structure

```
├── css/
│   └── style.css         # All styling and responsive design
├── js/
│   └── script.js         # All functionality and interactions
├── assets/
│   ├── images/           # Product images folder
│   └── icons/            # Icons folder
├── index.html
├── products.html
├── cart.html
├── checkout.html
├── about.html
├── contact.html
└── README.md
```

## New Homepage Sections

### 1. Deal of the Day
- Displays a featured product with special discount (40% off)
- Shows countdown timer for deal expiration
- Highlights limited time offer

### 2. Deals For You
- Shows 4 personalized product recommendations
- Displays current discount percentages
- Features product ratings and reviews

### 3. Trending Products
- Displays 6 most popular products sorted by rating
- Shows customer reviews and ratings
- Updated based on customer preferences

### 4. Shop by Category
- Browse products by Electronics, Fashion, Home, and Sports
- Click any category to view all products in that category
- Shows product count for each category

## Dealer Management System

### For Dealers:
- Different dealers can register and list their products for sale
- Products can be added with pricing, descriptions, and images
- Deals and offers can be created for their products

### For Admin:
- All dealer products and deals require admin authorization
- Admin dashboard to approve/reject new products
- Admin can manage dealer accounts and permissions
- Can set policies for discounts and special offers

**Note:** Dealer management system is in development phase. Integration with backend authentication system will be required.

## Features in Detail

### Shopping Cart
- Add/remove products dynamically
- Update quantities with +/- buttons
- Cart persists across browser sessions
- Real-time total calculations

### Product Filtering & Sorting
- Filter by category (Electronics, Fashion, Home, Sports)
- Filter by price range
- Sort by price, name, or rating
- Reset all filters option

### Checkout System
- Customer information form
- Billing address option
- Payment method selection
- Form validation
- Order summary display

## Customization

To add new products, edit the `products` array in `js/script.js`:

```javascript
{
    id: 13,
    name: "Product Name",
    category: "electronics",
    price: 99.99,
    originalPrice: 149.99,
    rating: 4.5,
    reviews: 100,
    image: "emoji",
    description: "Product description"
}
```

## Browser Support

Works on all modern browsers:
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## No Dependencies

- Pure HTML, CSS, and JavaScript
- No frameworks or libraries needed
- Works locally without a server

**Enjoy shopping with ShopKing!**
