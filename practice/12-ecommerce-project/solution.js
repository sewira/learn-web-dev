/*
================================================
SOLUTION: ShopJS E-Commerce Project
================================================
*/

// ============================================
// PRODUCT DATA
// ============================================
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
        price: 199.99,
        category: "electronics",
        emoji: "🎧",
        inStock: true
    },
    {
        id: 2,
        name: "Smart Watch",
        description: "Track your fitness, receive notifications, and more with this sleek smart watch.",
        price: 299.99,
        category: "electronics",
        emoji: "⌚",
        inStock: true
    },
    {
        id: 3,
        name: "Laptop Stand",
        description: "Ergonomic aluminum laptop stand for better posture and cooling.",
        price: 49.99,
        category: "accessories",
        emoji: "💻",
        inStock: true
    },
    {
        id: 4,
        name: "Cotton T-Shirt",
        description: "Comfortable 100% cotton t-shirt available in multiple colors.",
        price: 24.99,
        category: "clothing",
        emoji: "👕",
        inStock: true
    },
    {
        id: 5,
        name: "Bluetooth Speaker",
        description: "Portable bluetooth speaker with deep bass and 12-hour playtime.",
        price: 79.99,
        category: "electronics",
        emoji: "🔊",
        inStock: true
    },
    {
        id: 6,
        name: "Running Shoes",
        description: "Lightweight running shoes with cushioned sole for maximum comfort.",
        price: 129.99,
        category: "clothing",
        emoji: "👟",
        inStock: false
    },
    {
        id: 7,
        name: "Leather Wallet",
        description: "Genuine leather wallet with RFID protection and multiple card slots.",
        price: 39.99,
        category: "accessories",
        emoji: "👛",
        inStock: true
    },
    {
        id: 8,
        name: "Wireless Mouse",
        description: "Ergonomic wireless mouse with silent clicks and long battery life.",
        price: 34.99,
        category: "electronics",
        emoji: "🖱️",
        inStock: true
    },
    {
        id: 9,
        name: "Denim Jacket",
        description: "Classic denim jacket perfect for any casual outfit.",
        price: 89.99,
        category: "clothing",
        emoji: "🧥",
        inStock: true
    },
    {
        id: 10,
        name: "Phone Case",
        description: "Protective phone case with shock absorption and slim design.",
        price: 19.99,
        category: "accessories",
        emoji: "📱",
        inStock: true
    },
    {
        id: 11,
        name: "Mechanical Keyboard",
        description: "RGB mechanical keyboard with customizable switches and macros.",
        price: 149.99,
        category: "electronics",
        emoji: "⌨️",
        inStock: true
    },
    {
        id: 12,
        name: "Sunglasses",
        description: "Polarized sunglasses with UV protection and stylish design.",
        price: 59.99,
        category: "accessories",
        emoji: "🕶️",
        inStock: true
    }
];


// ============================================
// CART STATE
// ============================================
const CART_STORAGE_KEY = 'shopjs_cart';
let cart = [];
let currentCategory = 'all';
let searchQuery = '';


// ============================================
// DOM ELEMENTS
// ============================================
const productsGrid = document.getElementById('products-grid');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.getElementById('cart-count');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartTax = document.getElementById('cart-tax');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const clearCartBtn = document.getElementById('clear-cart-btn');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const categoryBtns = document.querySelectorAll('.category-btn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');


// ============================================
// EXERCISE 1: RENDER PRODUCTS
// ============================================
function renderProducts() {
    // Filter by category
    let filteredProducts = products;
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }

    // Filter by search query
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
    }

    // Handle empty results
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #64748b;">
                <p style="font-size: 3rem; margin-bottom: 1rem;">🔍</p>
                <p>No products found matching your search.</p>
            </div>
        `;
        return;
    }

    // Render products
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button
                        class="add-to-cart-btn"
                        data-id="${product.id}"
                        ${!product.inStock ? 'disabled' : ''}
                    >
                        ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}


// ============================================
// EXERCISE 2: ADD TO CART
// ============================================
function addToCart(productId) {
    // Find the product
    const product = products.find(p => p.id === productId);
    if (!product || !product.inStock) return;

    // Check if already in cart
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        // Increase quantity
        existingItem.quantity++;
    } else {
        // Add new item
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            emoji: product.emoji,
            quantity: 1
        });
    }

    // Save and update UI
    saveCart();
    updateCartUI();
    showToast(`${product.name} added to cart!`);
}


// ============================================
// EXERCISE 3: UPDATE CART QUANTITY
// ============================================
function updateQuantity(productId, change) {
    // Find item in cart
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    // Update quantity
    item.quantity += change;

    // Remove if quantity is 0 or less
    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
        showToast('Item removed from cart');
    }

    // Save and update
    saveCart();
    updateCartUI();
}


// ============================================
// EXERCISE 4: REMOVE FROM CART
// ============================================
function removeFromCart(productId) {
    const item = cart.find(item => item.id === productId);
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    if (item) {
        showToast(`${item.name} removed from cart`);
    }
}


// ============================================
// EXERCISE 5: CALCULATE CART TOTALS
// ============================================
function calculateTotals() {
    // Calculate subtotal using reduce
    const subtotal = cart.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);

    // Calculate tax (10%)
    const tax = subtotal * 0.10;

    // Calculate total
    const total = subtotal + tax;

    return { subtotal, tax, total };
}


// ============================================
// EXERCISE 6: SAVE/LOAD CART TO LOCALSTORAGE
// ============================================
function saveCart() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function loadCart() {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
        try {
            cart = JSON.parse(stored);
        } catch (e) {
            console.error('Error loading cart:', e);
            cart = [];
        }
    }
}


// ============================================
// EXERCISE 7: UPDATE CART UI
// ============================================
function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Render cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <span>🛒</span>
                <p>Your cart is empty</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.emoji}</div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} × ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}</div>
                    <div class="cart-item-actions">
                        <button class="quantity-btn" data-id="${item.id}" data-action="decrease">-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button>
                        <button class="remove-item-btn" data-id="${item.id}">🗑️</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Update totals
    const { subtotal, tax, total } = calculateTotals();
    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    cartTax.textContent = `$${tax.toFixed(2)}`;
    cartTotal.textContent = `$${total.toFixed(2)}`;
}


// ============================================
// HELPER FUNCTIONS
// ============================================
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function clearCart() {
    if (cart.length === 0) return;
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        updateCartUI();
        showToast('Cart cleared');
    }
}

function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }

    const { total } = calculateTotals();
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    alert(`Thank you for your order!\n\nItems: ${itemCount}\nTotal: $${total.toFixed(2)}\n\nThis is a demo - no actual payment processed.`);

    cart = [];
    saveCart();
    updateCartUI();
    closeCartSidebar();
    showToast('Order placed successfully!');
}


// ============================================
// EVENT LISTENERS
// ============================================
cartBtn.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartSidebar);
cartOverlay.addEventListener('click', closeCartSidebar);

productsGrid.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart-btn')) {
        const productId = parseInt(e.target.dataset.id);
        addToCart(productId);
    }
});

cartItems.addEventListener('click', (e) => {
    const productId = parseInt(e.target.dataset.id);

    if (e.target.classList.contains('quantity-btn')) {
        const action = e.target.dataset.action;
        updateQuantity(productId, action === 'increase' ? 1 : -1);
    }

    if (e.target.classList.contains('remove-item-btn')) {
        removeFromCart(productId);
    }
});

categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        renderProducts();
    });
});

searchBtn.addEventListener('click', () => {
    searchQuery = searchInput.value;
    renderProducts();
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchQuery = searchInput.value;
        renderProducts();
    }
});

searchInput.addEventListener('input', () => {
    if (searchInput.value === '') {
        searchQuery = '';
        renderProducts();
    }
});

clearCartBtn.addEventListener('click', clearCart);
checkoutBtn.addEventListener('click', checkout);


// ============================================
// INITIALIZE APP
// ============================================
function init() {
    loadCart();
    renderProducts();
    updateCartUI();
}

init();

console.log('=== ShopJS Solution Loaded ===');
