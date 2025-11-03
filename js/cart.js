// Cart management

let cart = [];

// Load cart from localStorage
function loadCart() {
    const stored = localStorage.getItem('cart');
    if (stored) {
        cart = JSON.parse(stored);
    }
    displayCart();
    if (typeof calculateBill === 'function') {
        calculateBill();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Add item to cart
function addToCart(itemId) {
    // Get menu items
    const stored = localStorage.getItem('menuItems');
    if (!stored) return;
    
    const menuItems = JSON.parse(stored);
    const item = menuItems.find(m => m.id === itemId);
    
    if (!item) return;
    
    // Check if item already in cart
    const existingItem = cart.find(c => c.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1
        });
    }
    
    saveCart();
    displayCart();
    if (typeof calculateBill === 'function') {
        calculateBill();
    }
}

// Update quantity
function updateQuantity(itemId, change) {
    const item = cart.find(c => c.id === itemId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(itemId);
    } else {
        saveCart();
        displayCart();
        if (typeof calculateBill === 'function') {
            calculateBill();
        }
    }
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(c => c.id !== itemId);
    saveCart();
    displayCart();
    if (typeof calculateBill === 'function') {
        calculateBill();
    }
}

// Clear cart
function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Are you sure you want to clear the cart?')) {
        cart = [];
        saveCart();
        displayCart();
        if (typeof calculateBill === 'function') {
            calculateBill();
        }
    }
}

// Display cart
function displayCart() {
    const cartItems = document.getElementById('cart-items');
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty. Add items from the menu!</p>';
        return;
    }
    
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        const subtotal = item.price * item.quantity;
        
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price.toFixed(2)} each</div>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <div class="cart-item-total">₹${subtotal.toFixed(2)}</div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
}

// Expose functions globally
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.clearCart = clearCart;

// Set up clear cart button
document.addEventListener('DOMContentLoaded', () => {
    const clearCartBtn = document.getElementById('clear-cart-btn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
});

