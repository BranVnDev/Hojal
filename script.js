// ===== SIDEBAR POSITION CONTROL =====
function setSidebarPosition(position) {
    const layout = document.getElementById('dashboardLayout');
    const buttons = document.querySelectorAll('.control-btn');

    // Remove all position classes
    layout.classList.remove('sidebar-left', 'sidebar-right', 'sidebar-top');

    // Add new position class
    layout.classList.add(`sidebar-${position}`);

    // Update active button
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-position') === position) {
            btn.classList.add('active');
        }
    });

    // Save preference to localStorage
    localStorage.setItem('sidebarPosition', position);

    // Show notification
    const positionNames = {
        'left': 'Izquierda',
        'right': 'Derecha',
        'top': 'Arriba'
    };
    showNotification(`Menú movido a: ${positionNames[position]}`);
}

// ===== LOAD SAVED POSITION =====
function loadSidebarPosition() {
    const savedPosition = localStorage.getItem('sidebarPosition') || 'left';
    setSidebarPosition(savedPosition);
}

// ===== TOGGLE CONTROLS VISIBILITY =====
function toggleControls() {
    const controls = document.getElementById('sidebarControls');
    const showBtn = document.getElementById('showControlsBtn');

    if (controls && showBtn) {
        if (controls.style.display === 'none') {
            controls.style.display = 'flex';
            showBtn.style.display = 'none';
        } else {
            controls.style.display = 'none';
            showBtn.style.display = 'flex';
        }
    }
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="2"/>
                <path d="M10 6V10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <circle cx="10" cy="14" r="1" fill="currentColor"/>
            </svg>
            <span>${message}</span>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #232F3E;
        color: white;
        padding: 12px 20px;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 14px;
        border-left: 4px solid #FF9900;
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// ===== SIDEBAR LINK INTERACTIONS =====
const sidebarLinks = document.querySelectorAll('.sidebar-link');
sidebarLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        // Remove active class from all links
        sidebarLinks.forEach(l => l.classList.remove('active'));

        // Add active class to clicked link
        this.classList.add('active');

        const sectionName = this.querySelector('span').textContent;
        showNotification(`Navegando a: ${sectionName}`);
    });
});

// ===== SEARCH FUNCTIONALITY =====
const searchInput = document.querySelector('.search-input');
if (searchInput) {
    searchInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            const query = this.value.trim();
            if (query) {
                performSearch(query);
            }
        }
    });
}

function performSearch(query) {
    console.log(`Buscando: ${query}`);
    showNotification(`Buscando "${query}"...`);
}

// ===== PRODUCT CARD INTERACTIONS =====
const productCards = document.querySelectorAll('.product-item');
productCards.forEach(card => {
    card.addEventListener('click', function () {
        const productName = this.querySelector('h4').textContent;
        showNotification(`Viendo: ${productName}`);
    });
});

// ===== ACCOUNT CARD INTERACTIONS =====
const accountCards = document.querySelectorAll('.account-card');
accountCards.forEach(card => {
    card.addEventListener('click', function () {
        const cardTitle = this.querySelector('h3').textContent;
        showNotification(`Abriendo: ${cardTitle}`);
    });
});

// ===== ANIMATIONS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification-content svg {
        stroke: #FF9900;
        flex-shrink: 0;
    }
`;
document.head.appendChild(style);

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function () {
    console.log('AutoNova Dashboard cargado');

    // Load saved sidebar position
    loadSidebarPosition();

    // Welcome message
    setTimeout(() => {
        showNotification('¡Bienvenido a AutoNova! 🚗');
    }, 500);
});

// ===== EXPORT FUNCTIONS =====
window.AutoNova = {
    setSidebarPosition,
    showNotification,
    performSearch
};
