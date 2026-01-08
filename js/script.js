// Sample products data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 6639,
        originalPrice: 10789,
        rating: 4.5,
        reviews: 128,
        image: "🎧",
        description: "High-quality wireless headphones with noise cancellation and 30-hour battery life."
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 16599,
        originalPrice: 24899,
        rating: 4.8,
        reviews: 256,
        image: "⌚",
        description: "Advanced smartwatch with fitness tracking and heart rate monitor."
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "sports",
        price: 7469,
        originalPrice: 12449,
        rating: 4.6,
        reviews: 89,
        image: "👟",
        description: "Professional running shoes with advanced cushioning technology."
    },
    {
        id: 4,
        name: "Designer T-Shirt",
        category: "fashion",
        price: 2904,
        originalPrice: 4979,
        rating: 4.3,
        reviews: 142,
        image: "👕",
        description: "Premium cotton t-shirt with modern design."
    },
    {
        id: 5,
        name: "Coffee Maker",
        category: "home",
        price: 4149,
        originalPrice: 6639,
        rating: 4.7,
        reviews: 203,
        image: "☕",
        description: "Programmable coffee maker with thermal carafe."
    },
    {
        id: 6,
        name: "Office Chair",
        category: "home",
        price: 20749,
        originalPrice: 33199,
        rating: 4.5,
        reviews: 175,
        image: "🪑",
        description: "Ergonomic office chair for comfortable long-hour sitting."
    },
    {
        id: 7,
        name: "Yoga Mat",
        category: "sports",
        price: 2074,
        originalPrice: 3319,
        rating: 4.4,
        reviews: 96,
        image: "🧘",
        description: "Premium non-slip yoga mat with carrying strap."
    },
    {
        id: 8,
        name: "Winter Jacket",
        category: "fashion",
        price: 9959,
        originalPrice: 16599,
        rating: 4.6,
        reviews: 118,
        image: "🧥",
        description: "Waterproof and warm winter jacket for cold weather."
    },
    {
        id: 9,
        name: "Portable Speaker",
        category: "electronics",
        price: 4979,
        originalPrice: 8299,
        rating: 4.4,
        reviews: 167,
        image: "🔊",
        description: "Bluetooth speaker with 360-degree sound and water resistance."
    },
    {
        id: 10,
        name: "Desk Lamp",
        category: "home",
        price: 3319,
        originalPrice: 5809,
        rating: 4.5,
        reviews: 87,
        image: "💡",
        description: "LED desk lamp with adjustable brightness and color temperature."
    },
    {
        id: 11,
        name: "Dumbbell Set",
        category: "sports",
        price: 8299,
        originalPrice: 13279,
        rating: 4.7,
        reviews: 134,
        image: "🏋️",
        description: "Complete home gym dumbbell set with stand."
    },
    {
        id: 12,
        name: "Sunglasses",
        category: "fashion",
        price: 5809,
        originalPrice: 9959,
        rating: 4.5,
        reviews: 203,
        image: "😎",
        description: "UV protection sunglasses with polarized lenses."
    }
];

// Cart storage
let cart = JSON.parse(localStorage.getItem('shopkingCart')) || [];

// ===========================
// Initialize Page
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'index.html' || currentPage === '') {
        displayDealOfTheDay();
        displayDealsForYou();
        displayTrendingProducts();
        displayProductCategories();
    } else if (currentPage === 'products.html') {
        displayAllProducts();
    } else if (currentPage === 'cart.html') {
        displayCartItems();
    } else if (currentPage === 'checkout.html') {
        displayCheckoutItems();
    }

    // Event listeners for contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Event listeners for checkout form
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }

    // Cart button navigation
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            window.location.href = 'cart.html';
        });
    }

    // Modal close button
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Click outside modal to close
    window.addEventListener('click', (event) => {
        const modal = document.getElementById('productModal');
        if (event.target === modal) {
            closeModal();
        }
    });

    // Price range filter
    const priceRange = document.getElementById('priceRange');
    if (priceRange) {
        priceRange.addEventListener('input', (e) => {
            document.getElementById('priceValue').textContent = e.target.value;
        });
    }

    // Same address checkbox
    const sameAddress = document.getElementById('sameAddress');
    if (sameAddress) {
        sameAddress.addEventListener('change', (e) => {
            const billingForm = document.getElementById('billingForm');
            billingForm.style.display = e.target.checked ? 'none' : 'block';
        });
    }
});

// ===========================
// Deal of the Day (Home Page)
// ===========================

function displayDealOfTheDay() {
    const container = document.getElementById('dealOfDay');
    if (!container) return;

    // Get a random product as deal of the day with 40% discount
    const dealProduct = products[Math.floor(Math.random() * products.length)];
    const discountPercent = 40;
    const dealPrice = Math.round(dealProduct.price * (1 - discountPercent / 100));

    const timeLeft = '23:45:30'; // This can be updated dynamically

    container.innerHTML = `
        <div class="deal-product">
            <div class="deal-product-image">${dealProduct.image}</div>
            <div class="deal-product-name">${dealProduct.name}</div>
            <div class="deal-discount-badge">-${discountPercent}% OFF</div>
            <div class="deal-price">₹${dealPrice}</div>
            <div class="deal-original-price">₹${dealProduct.price}</div>
            <div class="deal-timer">⏱️ Ends in ${timeLeft}</div>
            <button class="deal-button" onclick="addToCart(${dealProduct.id})">Add to Cart</button>
        </div>
        <div class="deal-info">
            <h3>🎉 Limited Time Offer!</h3>
            <p><strong>${dealProduct.name}</strong> is available at an exclusive deal today!</p>
            <p>${dealProduct.description}</p>
            <p>✨ Be quick! Deals are limited and running out fast.</p>
        </div>
    `;
}

// ===========================
// Deals for You (Recommendations)
// ===========================

function displayDealsForYou() {
    const container = document.getElementById('dealsForYou');
    if (!container) return;

    // Get random products for recommendations (simulate customer recommendations)
    const recommendations = [];
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    const selectedProducts = shuffled.slice(0, 4);

    container.innerHTML = selectedProducts.map(product => {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        return `
            <div class="deal-card">
                <div class="deal-card-badge">-${discount}%</div>
                <div class="product-image">${product.image}</div>
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-category">${product.category}</div>
                    <div class="product-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
                    <div class="product-price">
                        <span class="price">₹${product.price}</span>
                        <span class="original-price">₹${product.originalPrice}</span>
                    </div>
                    <div class="product-buttons">
                        <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                        <button class="view-details" onclick="viewProductDetails(${product.id})">View</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// ===========================
// Trending Products (Home Page)
// ===========================

function displayTrendingProducts() {
    const container = document.getElementById('trendingProducts');
    if (!container) return;

    // Sort products by rating to show trending items
    const trending = [...products].sort((a, b) => b.rating - a.rating).slice(0, 6);
    
    container.innerHTML = trending.map(product => {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        return `
            <div class="product-card">
                <div class="product-image">${product.image}</div>
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-category">${product.category}</div>
                    <div class="product-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
                    <div class="product-price">
                        <span class="price">₹${product.price}</span>
                        <span class="original-price">₹${product.originalPrice}</span>
                    </div>
                    <div class="product-buttons">
                        <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                        <button class="view-details" onclick="viewProductDetails(${product.id})">View</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// ===========================
// Product Categories Display
// ===========================

function displayProductCategories() {
    const container = document.getElementById('categoryGrid');
    if (!container) return;

    const categoryData = [
        { name: 'Electronics', icon: '📱', color: '#3498db' },
        { name: 'Fashion', icon: '👕', color: '#e74c3c' },
        { name: 'Home', icon: '🏠', color: '#2ecc71' },
        { name: 'Sports', icon: '⚽', color: '#f39c12' }
    ];

    container.innerHTML = categoryData.map(cat => `
        <div class="category-card" onclick="showCategoryProducts('${cat.name.toLowerCase()}')">
            <div class="category-icon">${cat.icon}</div>
            <h3>${cat.name}</h3>
            <p>${getProductCountByCategory(cat.name.toLowerCase())} products</p>
        </div>
    `).join('');
}

// ===========================
// Show Products by Category
// ===========================

function showCategoryProducts(category) {
    const categoryProducts = products.filter(p => p.category === category);
    const categoryGrid = document.getElementById('categoryGrid');
    const categorySection = document.getElementById('categoryProductsSection');
    const categoryName = document.getElementById('selectedCategoryName');
    const productsContainer = document.getElementById('categoryProducts');

    categoryName.textContent = category.charAt(0).toUpperCase() + category.slice(1) + ' Products';

    productsContainer.innerHTML = categoryProducts.map(product => {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        return `
            <div class="product-card">
                <div class="product-image">${product.image}</div>
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-category">${product.category}</div>
                    <div class="product-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
                    <div class="product-price">
                        <span class="price">₹${product.price}</span>
                        <span class="original-price">₹${product.originalPrice}</span>
                    </div>
                    <div class="product-buttons">
                        <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                        <button class="view-details" onclick="viewProductDetails(${product.id})">View</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    categoryGrid.style.display = 'none';
    categorySection.style.display = 'block';
    window.scrollTo({ top: categorySection.offsetTop - 100, behavior: 'smooth' });
}

// ===========================
// Close Category Products View
// ===========================

function closeCategoryProducts() {
    document.getElementById('categoryGrid').style.display = 'grid';
    document.getElementById('categoryProductsSection').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===========================
// Get Product Count by Category
// ===========================

function getProductCountByCategory(category) {
    return products.filter(p => p.category === category).length;
}

// ===========================
// Initialize Category Cards
// ===========================

function initializeCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function() {
            const categoryText = this.querySelector('h3').textContent;
            window.location.href = `products.html?category=${categoryText}`;
        });
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.05)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ===========================
// Featured Products (Home Page)
// ===========================

function displayFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    const featured = products.slice(0, 6);
    container.innerHTML = featured.map(product => createProductCard(product)).join('');
}

// ===========================
// All Products (Products Page)
// ===========================

function displayAllProducts() {
    const container = document.getElementById('productsGrid');
    if (!container) return;

    const sortBy = document.getElementById('sortBy')?.value || 'default';
    let filtered = [...products];

    // Apply filters
    filtered = applyFilters(filtered);

    // Apply sorting
    filtered = sortProducts(filtered, sortBy);

    // Update product count
    const countElement = document.getElementById('productCount');
    if (countElement) {
        countElement.textContent = filtered.length;
    }

    container.innerHTML = filtered.map(product => createProductCard(product)).join('');
}

function applyFilters(productList) {
    const categories = Array.from(document.querySelectorAll('.filter-group input[type="checkbox"]:checked'))
        .map(cb => cb.value);
    const maxPrice = parseInt(document.getElementById('priceRange')?.value || 1000);

    return productList.filter(product => {
        const categoryMatch = categories.length === 0 || categories.includes(product.category);
        const priceMatch = product.price <= maxPrice;
        return categoryMatch && priceMatch;
    });
}

function sortProducts(productList = null, sortBy = null) {
    const container = document.getElementById('productsGrid');
    if (!container) return productList || [];

    const sorted = [...(productList || products)];

    if (!sortBy) {
        sortBy = document.getElementById('sortBy')?.value || 'default';
    }

    switch (sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        default:
            break;
    }

    if (container) {
        displayAllProducts();
    }

    return sorted;
}

function resetFilters() {
    document.querySelectorAll('.filter-group input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.getElementById('priceRange').value = 1000;
    document.getElementById('priceValue').textContent = '1000';
    document.getElementById('sortBy').value = 'default';
    displayAllProducts();
}

// ===========================
// Product Card
// ===========================

function createProductCard(product) {
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    return `
        <div class="product-card">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
                <div class="product-price">
                    <div>
                        <span class="price">₹${product.price}</span>
                        ${product.originalPrice > product.price ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
                        ${discount > 0 ? `<span style="color: #e74c3c; margin-left: 10px;">-${discount}%</span>` : ''}
                    </div>
                </div>
                <div class="product-buttons">
                    <button class="add-to-cart btn-small" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="view-details btn-small" onclick="showProductDetail(${product.id})">Details</button>
                </div>
            </div>
        </div>
    `;
}

// ===========================
// Cart Functions
// ===========================

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    displayCartItems();
}

function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart();
        updateCartCount();
        displayCartItems();
    }
}

function saveCart() {
    localStorage.setItem('shopkingCart', JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = total;
    }
}

function displayCartItems() {
    const container = document.getElementById('cartItemsContainer');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty</p>
                <a href="products.html" class="btn btn-primary">Start Shopping</a>
            </div>
        `;
        updateCartTotals();
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${item.image}</div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button class="btn-small" style="background-color: #e74c3c; color: white; border: none; cursor: pointer;" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
            <div style="text-align: right;">
                <strong>₹${(item.price * item.quantity)}</strong>
            </div>
        </div>
    `).join('');

    updateCartTotals();
}

function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 50 : 0;
    const tax = Math.floor(subtotal * 0.05); // 5% tax
    const total = subtotal + shipping + tax;

    // Update cart page totals
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    if (subtotalEl) subtotalEl.textContent = `₹${subtotal}`;
    if (shippingEl) shippingEl.textContent = `₹${shipping}`;
    if (taxEl) taxEl.textContent = `₹${tax}`;
    if (totalEl) totalEl.textContent = `₹${total}`;

    // Update checkout page totals
    const checkoutSubtotal = document.getElementById('checkoutSubtotal');
    const checkoutShipping = document.getElementById('checkoutShipping');
    const checkoutTax = document.getElementById('checkoutTax');
    const checkoutTotal = document.getElementById('checkoutTotal');

    if (checkoutSubtotal) checkoutSubtotal.textContent = `₹${subtotal}`;
    if (checkoutShipping) checkoutShipping.textContent = `₹${shipping}`;
    if (checkoutTax) checkoutTax.textContent = `₹${tax}`;
    if (checkoutTotal) checkoutTotal.textContent = `₹${total}`;
}

function displayCheckoutItems() {
    const container = document.getElementById('checkoutItems');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p>No items in cart</p>';
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <div>
                <div class="checkout-item-name">${item.name}</div>
                <div class="checkout-item-qty">Quantity: ${item.quantity}</div>
            </div>
            <div>₹${(item.price * item.quantity)}</div>
        </div>
    `).join('');

    updateCartTotals();
}

function continueShopping() {
    window.location.href = 'products.html';
}

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    window.location.href = 'checkout.html';
}

// ===========================
// Product Detail Modal
// ===========================

function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('productModal');
    const detailContainer = document.getElementById('productDetail');

    detailContainer.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-image">${product.image}</div>
            <div class="product-detail-info">
                <h2>${product.name}</h2>
                <div class="product-detail-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
                <div class="product-detail-price">₹${product.price}</div>
                <p class="product-detail-description">${product.description}</p>
                <div class="product-detail-info">
                    <p><strong>Category:</strong> ${product.category}</p>
                    <p><strong>In Stock:</strong> Yes</p>
                </div>
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal();">Add to Cart</button>
                <button class="btn btn-secondary" onclick="closeModal();">Close</button>
            </div>
        </div>
    `;

    modal.style.display = 'block';
}

// Alias for viewProductDetails (used in new homepage sections)
function viewProductDetails(productId) {
    showProductDetail(productId);
}

function closeModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// ===========================
// Checkout Form
// ===========================

function handleCheckoutSubmit(e) {
    e.preventDefault();

    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zipcode: document.getElementById('zipcode').value,
        cardName: document.getElementById('cardName').value,
        cardNumber: document.getElementById('cardNumber').value.replace(/\s/g, ''),
        expiry: document.getElementById('expiry').value,
        cvv: document.getElementById('cvv').value
    };

    // Basic validation
    if (!validateCheckoutForm(formData)) {
        showNotification('Please fill all required fields correctly!');
        return;
    }

    // Simulate payment processing
    showNotification('Processing your order...');

    setTimeout(() => {
        // Clear cart and redirect
        cart = [];
        saveCart();
        updateCartCount();
        showNotification('Order placed successfully!');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }, 2000);
}

function validateCheckoutForm(data) {
    if (!data.firstName || !data.lastName || !data.email || !data.phone) return false;
    if (!data.address || !data.city || !data.state || !data.zipcode) return false;
    if (!data.cardName || !data.cardNumber || !data.expiry || !data.cvv) return false;
    if (data.cardNumber.length !== 16) return false;
    if (data.cvv.length !== 3) return false;
    return true;
}

// ===========================
// Contact Form
// ===========================

function handleContactSubmit(e) {
    e.preventDefault();

    const formData = {
        name: document.getElementById('contactName').value,
        email: document.getElementById('contactEmail').value,
        phone: document.getElementById('contactPhone').value,
        subject: document.getElementById('contactSubject').value,
        message: document.getElementById('contactMessage').value
    };

    // Here you would normally send data to a server
    console.log('Contact Form Data:', formData);

    showNotification('Thank you! We will get back to you soon.');
    document.getElementById('contactForm').reset();
}

// ===========================
// Notifications
// ===========================

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #27ae60;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        animation: slideIn 0.3s ease-in-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Format credit card input
const cardNumber = document.getElementById('cardNumber');
if (cardNumber) {
    cardNumber.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\s/g, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formattedValue;
    });
}

// Format expiry input
const expiry = document.getElementById('expiry');
if (expiry) {
    expiry.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value;
    });
}

// ===========================
// Interactive Features
// ===========================

function claimOffer() {
    alert('🎉 Offer claimed! Use code SHOPKING20 at checkout for 20% discount on your first purchase.');
    window.location.href = 'products.html';
}

// Add smooth scroll behavior
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
});

// Add product card click handlers
document.addEventListener('click', function(e) {
    const productCard = e.target.closest('.product-card');
    if (productCard && !e.target.classList.contains('add-to-cart') && !e.target.classList.contains('view-details')) {
        const button = productCard.querySelector('.view-details');
        if (button) {
            button.click();
        }
    }
});
