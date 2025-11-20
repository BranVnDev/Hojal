// ===== CARRITO DE COMPRAS =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Actualizar contador del carrito
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Agregar producto al carrito
function addToCart(name, price, image) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: Date.now(),
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${name} agregado al carrito`, 'success');
}

// Eliminar producto del carrito
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
    showNotification('Producto eliminado del carrito', 'info');
}

// Actualizar cantidad
function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
            updateCartCount();
        }
    }
}

// Renderizar carrito
function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 60px 20px;">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style="margin-bottom: 20px;">
                    <path d="M15 15H20L25 50H62.5L70 25H25" stroke="#D5D9D9" stroke-width="3"/>
                    <circle cx="30" cy="65" r="5" fill="#D5D9D9"/>
                    <circle cx="60" cy="65" r="5" fill="#D5D9D9"/>
                </svg>
                <h2 style="font-size: 24px; margin-bottom: 10px;">Tu carrito está vacío</h2>
                <p style="color: #565959; margin-bottom: 20px;">Agrega productos para comenzar tu compra</p>
                <button onclick="window.location.href='tienda.html'" style="padding: 12px 24px; background: #FF9900; color: white; border: none; border-radius: 8px; font-size: 16px; cursor: pointer;">Ir a la tienda</button>
            </div>
        `;
        if (cartSummary) cartSummary.style.display = 'none';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p class="cart-item-price">$${item.price.toLocaleString()}<sup>00</sup></p>
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <div class="cart-item-actions">
                <p class="cart-item-subtotal">$${(item.price * item.quantity).toLocaleString()}<sup>00</sup></p>
                <button onclick="removeFromCart(${item.id})" class="remove-btn">Eliminar</button>
            </div>
        </div>
    `).join('');

    // Calcular totales
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 1000 ? 0 : 150;
    const total = subtotal + shipping;

    if (cartSummary) {
        cartSummary.innerHTML = `
            <h3>Resumen del pedido</h3>
            <div class="summary-line">
                <span>Subtotal (${cart.reduce((sum, item) => sum + item.quantity, 0)} productos)</span>
                <span>$${subtotal.toLocaleString()}<sup>00</sup></span>
            </div>
            <div class="summary-line">
                <span>Envío</span>
                <span>${shipping === 0 ? 'GRATIS' : '$' + shipping + '<sup>00</sup>'}</span>
            </div>
            <div class="summary-total">
                <span>Total</span>
                <span>$${total.toLocaleString()}<sup>00</sup></span>
            </div>
            <button class="checkout-btn" onclick="checkout()">Proceder al pago</button>
        `;
        cartSummary.style.display = 'block';
    }
}

// Proceder al pago
function checkout() {
    showNotification('Redirigiendo al proceso de pago...', 'success');
    setTimeout(() => {
        alert('Funcionalidad de pago en desarrollo');
    }, 1000);
}

// Inicializar carrito al cargar la página
document.addEventListener('DOMContentLoaded', function () {
    updateCartCount();
    if (document.getElementById('cartItems')) {
        renderCart();
    }
});
