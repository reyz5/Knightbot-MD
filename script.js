// Product Data
const products = [
    // Men's Collection
    { id: 1, name: "Classic Men's Shirt", category: "men", price: 49.99, rating: 4.5, badge: "New" },
    { id: 2, name: "Casual Men's Jeans", category: "men", price: 79.99, rating: 4.8, badge: "Popular" },
    { id: 3, name: "Men's Polo Shirt", category: "men", price: 39.99, rating: 4.3, badge: null },
    { id: 4, name: "Men's Jacket", category: "men", price: 129.99, rating: 4.7, badge: "Sale" },
    { id: 5, name: "Men's Chinos", category: "men", price: 69.99, rating: 4.4, badge: null },
    { id: 6, name: "Men's Hoodie", category: "men", price: 59.99, rating: 4.6, badge: "New" },

    // Women's Collection
    { id: 7, name: "Elegant Dress", category: "women", price: 89.99, rating: 4.9, badge: "Popular" },
    { id: 8, name: "Women's Blouse", category: "women", price: 44.99, rating: 4.5, badge: null },
    { id: 9, name: "Women's Jeans", category: "women", price: 74.99, rating: 4.6, badge: "New" },
    { id: 10, name: "Summer Sundress", category: "women", price: 69.99, rating: 4.8, badge: "Sale" },
    { id: 11, name: "Women's Cardigan", category: "women", price: 54.99, rating: 4.4, badge: null },
    { id: 12, name: "Women's Skirt", category: "women", price: 39.99, rating: 4.3, badge: null },

    // Kids Collection
    { id: 13, name: "Kids T-Shirt", category: "kids", price: 19.99, rating: 4.7, badge: "New" },
    { id: 14, name: "Kids Jeans", category: "kids", price: 34.99, rating: 4.5, badge: null },
    { id: 15, name: "Kids Dress", category: "kids", price: 29.99, rating: 4.6, badge: "Popular" },
    { id: 16, name: "Kids Shorts", category: "kids", price: 24.99, rating: 4.4, badge: null },
    { id: 17, name: "Kids Hoodie", category: "kids", price: 39.99, rating: 4.8, badge: "Sale" },
    { id: 18, name: "Kids Jacket", category: "kids", price: 49.99, rating: 4.5, badge: null },

    // Accessories
    { id: 19, name: "Leather Belt", category: "accessories", price: 29.99, rating: 4.6, badge: null },
    { id: 20, name: "Sunglasses", category: "accessories", price: 79.99, rating: 4.7, badge: "New" },
    { id: 21, name: "Wristwatch", category: "accessories", price: 149.99, rating: 4.9, badge: "Popular" },
    { id: 22, name: "Leather Wallet", category: "accessories", price: 39.99, rating: 4.5, badge: null },
    { id: 23, name: "Canvas Bag", category: "accessories", price: 59.99, rating: 4.4, badge: "Sale" },
    { id: 24, name: "Baseball Cap", category: "accessories", price: 24.99, rating: 4.3, badge: null }
];

// Cart array
let cart = [];

// Icon mapping for product categories
const categoryIcons = {
    men: 'fa-male',
    women: 'fa-female',
    kids: 'fa-child',
    accessories: 'fa-hat-cowboy'
};

// Initialize the website
document.addEventListener('DOMContentLoaded', () => {
    loadProducts('all');
    setupEventListeners();
    loadCartFromStorage();
    updateCartUI();
});

// Setup all event listeners
function setupEventListeners() {
    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Navigation links
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', (e) => {
            document.querySelectorAll('.nav-menu a').forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const filter = e.target.dataset.filter;
            loadProducts(filter);
        });
    });

    // Category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const category = e.currentTarget.dataset.category;
            scrollToSection('products');
            setTimeout(() => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                const filterBtn = document.querySelector(`[data-filter="${category}"]`);
                if (filterBtn) {
                    filterBtn.classList.add('active');
                    loadProducts(category);
                }
            }, 500);
        });
    });

    // Cart icon
    const cartIcon = document.getElementById('cartIcon');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');

    cartIcon.addEventListener('click', () => {
        cartModal.classList.add('active');
    });

    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });

    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        filterProductsBySearch(searchTerm);
    });

    // Contact form
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });

    // Newsletter form
    document.querySelectorAll('.newsletter-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for subscribing to our newsletter!');
            form.reset();
        });
    });
}

// Load and display products
function loadProducts(filter = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    const filteredProducts = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.productId = product.id;

    const icon = categoryIcons[product.category] || 'fa-tshirt';
    const stars = generateStars(product.rating);

    card.innerHTML = `
        <div class="product-image">
            <i class="fas ${icon}"></i>
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        </div>
        <div class="product-info">
            <p class="product-category">${product.category}</p>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-rating">${stars}</div>
            <div class="product-price">
                <span class="price">$${product.price.toFixed(2)}</span>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Add
                </button>
            </div>
        </div>
    `;

    return card;
}

// Generate star rating
function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }

    return stars;
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCartUI();
    showNotification(`${product.name} added to cart!`);
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
}

// Update quantity in cart
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCartToStorage();
        updateCartUI();
    }
}

// Update cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: var(--dark-gray); padding: 2rem;">Your cart is empty</p>';
        cartTotal.textContent = '$0.00';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const icon = categoryIcons[item.category] || 'fa-tshirt';

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <i class="fas ${icon}"></i>
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('rayaneShopCart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('rayaneShopCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Filter products by search term
function filterProductsBySearch(searchTerm) {
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        const productId = parseInt(card.dataset.productId);
        const product = products.find(p => p.id === productId);

        if (product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--secondary-color);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.category-card, .product-card, .feature');
    elementsToAnimate.forEach(el => observer.observe(el));
});
