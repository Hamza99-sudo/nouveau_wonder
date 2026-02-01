// WonderShop - Main Application

// Sample Products Data with professional images
const defaultProducts = [
    {
        id: 1,
        name: "T-shirt Premium Homme",
        category: "homme",
        price: 8500,
        wholesalePrice: 6000,
        stock: 50,
        badge: "new",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
        description: "T-shirt en coton premium, confortable et durable. Disponible en plusieurs couleurs."
    },
    {
        id: 2,
        name: "Robe Elegante Femme",
        category: "femme",
        price: 18500,
        oldPrice: 24000,
        wholesalePrice: 13000,
        stock: 30,
        badge: "promo",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
        description: "Robe elegante pour toutes les occasions. Tissu de haute qualite."
    },
    {
        id: 3,
        name: "Jean Slim Fit Homme",
        category: "homme",
        price: 15000,
        wholesalePrice: 10500,
        stock: 45,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
        description: "Jean slim fit de haute qualite. Confortable et tendance."
    },
    {
        id: 4,
        name: "Blouse Chic Femme",
        category: "femme",
        price: 12000,
        wholesalePrice: 8500,
        stock: 25,
        badge: "new",
        image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&q=80",
        description: "Blouse legere et elegante pour un look professionnel."
    },
    {
        id: 5,
        name: "Ensemble Sport Enfant",
        category: "enfant",
        price: 12500,
        wholesalePrice: 9000,
        stock: 40,
        image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&q=80",
        description: "Ensemble confortable pour enfants. Tissu doux et resistant."
    },
    {
        id: 6,
        name: "Veste Cuir Premium",
        category: "homme",
        price: 45000,
        oldPrice: 55000,
        wholesalePrice: 32000,
        stock: 15,
        badge: "promo",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
        description: "Veste en cuir veritable, style moderne et intemporel."
    },
    {
        id: 7,
        name: "Sac a Main Luxe",
        category: "accessoires",
        price: 22000,
        wholesalePrice: 15500,
        stock: 20,
        badge: "new",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80",
        description: "Sac a main en cuir elegant et pratique."
    },
    {
        id: 8,
        name: "Chemise Business",
        category: "homme",
        price: 11500,
        wholesalePrice: 8000,
        stock: 35,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
        description: "Chemise classique pour un look professionnel impeccable."
    },
    {
        id: 9,
        name: "Jupe Plissee Tendance",
        category: "femme",
        price: 9500,
        wholesalePrice: 6700,
        stock: 28,
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaef?w=600&q=80",
        description: "Jupe plissee tendance et feminine."
    },
    {
        id: 10,
        name: "Polo Classic Enfant",
        category: "enfant",
        price: 7500,
        wholesalePrice: 5200,
        stock: 50,
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80",
        description: "Polo confortable pour enfants. Ideal pour l'ecole."
    },
    {
        id: 11,
        name: "Ceinture Cuir Italien",
        category: "accessoires",
        price: 6500,
        wholesalePrice: 4500,
        stock: 60,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
        description: "Ceinture en cuir veritable de haute qualite."
    },
    {
        id: 12,
        name: "Pull Over Cozy",
        category: "femme",
        price: 14000,
        oldPrice: 18000,
        wholesalePrice: 10000,
        stock: 5,
        badge: "promo",
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
        description: "Pull over chaud et confortable pour l'hiver."
    },
    {
        id: 13,
        name: "Sneakers Urban Style",
        category: "accessoires",
        price: 28000,
        wholesalePrice: 20000,
        stock: 25,
        badge: "new",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
        description: "Baskets confortables pour le sport et le quotidien."
    },
    {
        id: 14,
        name: "Robe Princesse Enfant",
        category: "enfant",
        price: 9000,
        wholesalePrice: 6300,
        stock: 30,
        image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&q=80",
        description: "Jolie robe pour petite fille. Parfaite pour les occasions speciales."
    },
    {
        id: 15,
        name: "Costume 3 Pieces",
        category: "homme",
        price: 65000,
        wholesalePrice: 48000,
        stock: 10,
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
        description: "Costume elegant pour homme. Coupe moderne et raffinee."
    },
    {
        id: 16,
        name: "Lunettes Aviator",
        category: "accessoires",
        price: 12000,
        wholesalePrice: 8500,
        stock: 40,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
        description: "Lunettes de soleil tendance avec protection UV."
    },
    {
        id: 17,
        name: "Robe de Soiree",
        category: "femme",
        price: 35000,
        wholesalePrice: 25000,
        stock: 12,
        badge: "new",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80",
        description: "Robe de soiree elegante pour les grandes occasions."
    },
    {
        id: 18,
        name: "Montre Classic",
        category: "accessoires",
        price: 45000,
        oldPrice: 55000,
        wholesalePrice: 32000,
        stock: 8,
        badge: "promo",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
        description: "Montre elegante avec bracelet en cuir."
    },
    {
        id: 19,
        name: "Sweat a Capuche",
        category: "homme",
        price: 16000,
        wholesalePrice: 11000,
        stock: 45,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
        description: "Sweat confortable avec capuche pour un style decontracte."
    },
    {
        id: 20,
        name: "Sandales Femme",
        category: "femme",
        price: 8500,
        wholesalePrice: 6000,
        stock: 35,
        image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80",
        description: "Sandales elegantes et confortables pour l'ete."
    }
];

// Initialize data
function initializeData() {
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify(defaultProducts));
    }
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
    if (!localStorage.getItem('orders')) {
        localStorage.setItem('orders', JSON.stringify([]));
    }
}

// Get data from localStorage
function getProducts() {
    return JSON.parse(localStorage.getItem('products')) || [];
}

function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function getOrders() {
    return JSON.parse(localStorage.getItem('orders')) || [];
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

// Save data to localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

function saveOrders(orders) {
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Format price in CFA
function formatPrice(price) {
    return price.toLocaleString('fr-FR') + ' FCFA';
}

// Navigation
function showSection(sectionName) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(`${sectionName}-section`).classList.remove('hidden');

    // Close cart if open
    document.getElementById('cart-sidebar').classList.remove('open');

    // Scroll to top
    window.scrollTo(0, 0);

    // Update checkout if showing
    if (sectionName === 'checkout') {
        updateCheckoutUI();
    }
}

// Toggle Cart Sidebar
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
    document.getElementById('cart-overlay').classList.toggle('open');
}

// Render Products
function renderProducts(containerId, products, showWholesale = false) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = products.map(product => {
        const stockStatus = getStockStatus(product.stock);
        const price = showWholesale ? product.wholesalePrice : product.price;
        const badgeClass = product.badge === 'new' ? 'new' : product.badge === 'promo' ? 'promo' : '';
        const badgeText = product.badge === 'new' ? 'Nouveau' : product.badge === 'promo' ? 'Promo' : '';

        return `
            <div class="product-card">
                <div class="product-image-container">
                    ${product.badge ? `<span class="product-badge ${badgeClass}">${badgeText}</span>` : ''}
                    <button class="product-wishlist" onclick="addToWishlist(${product.id})">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                    </button>
                    <img src="${product.image}" alt="${product.name}" class="product-image"
                         onerror="this.src='https://via.placeholder.com/600x600/f8f9fa/adb5bd?text=${encodeURIComponent(product.name)}'">
                </div>
                <div class="product-info">
                    <span class="product-category">${getCategoryLabel(product.category)}</span>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">
                        ${formatPrice(price)}
                        ${product.oldPrice && !showWholesale ? `<span class="product-price-old">${formatPrice(product.oldPrice)}</span>` : ''}
                    </p>
                    ${showWholesale ? `<p class="product-stock">Prix detail: ${formatPrice(product.price)}</p>` : ''}
                    <p class="product-stock ${stockStatus.class}">${stockStatus.text}</p>
                    <div class="product-actions">
                        <button class="add-cart-btn" onclick="addToCart(${product.id})"
                                ${product.stock === 0 ? 'disabled' : ''}>
                            ${product.stock === 0 ? 'Rupture' : 'Ajouter au panier'}
                        </button>
                        <button class="view-btn" onclick="viewProduct(${product.id})">Voir</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function getCategoryLabel(category) {
    const labels = {
        homme: 'Homme',
        femme: 'Femme',
        enfant: 'Enfant',
        accessoires: 'Accessoires'
    };
    return labels[category] || category;
}

function addToWishlist(productId) {
    showNotification('Ajoute aux favoris!', 'success');
}

function getStockStatus(stock) {
    if (stock === 0) return { text: 'Rupture de stock', class: 'out' };
    if (stock <= 10) return { text: `Plus que ${stock} en stock`, class: 'low' };
    return { text: `${stock} en stock`, class: '' };
}

// Filter Products
function filterProducts() {
    const category = document.getElementById('category-filter').value;
    const sort = document.getElementById('sort-filter').value;
    let products = getProducts();

    // Filter by category
    if (category !== 'all') {
        products = products.filter(p => p.category === category);
    }

    // Sort
    switch (sort) {
        case 'price-asc':
            products.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            products.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            products.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }

    renderProducts('all-products', products);
}

// View Product Detail
function viewProduct(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `
        <div class="product-detail">
            <img src="${product.image}" alt="${product.name}"
                 onerror="this.src='https://via.placeholder.com/400x400?text=Image'">
            <h2>${product.name}</h2>
            <p class="price">${formatPrice(product.price)}</p>
            <p class="description">${product.description}</p>
            <p>Categorie: ${product.category}</p>
            <p>Stock: ${product.stock} unites</p>
            ${product.stock > 0 ? `
                <div class="quantity-selector">
                    <button onclick="changeQuantity(-1)">-</button>
                    <input type="number" id="product-quantity" value="1" min="1" max="${product.stock}">
                    <button onclick="changeQuantity(1)">+</button>
                </div>
                <button class="add-cart-btn" style="width:100%; padding:15px;"
                        onclick="addToCartWithQuantity(${product.id})">
                    Ajouter au panier
                </button>
            ` : '<p style="color: var(--secondary); font-weight: bold;">Rupture de stock</p>'}
        </div>
    `;

    document.getElementById('modal').classList.add('open');
}

function changeQuantity(delta) {
    const input = document.getElementById('product-quantity');
    let value = parseInt(input.value) + delta;
    const max = parseInt(input.max);
    if (value < 1) value = 1;
    if (value > max) value = max;
    input.value = value;
}

function closeModal() {
    document.getElementById('modal').classList.remove('open');
}

// Cart Functions
function addToCart(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    if (!product || product.stock === 0) return;

    let cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity++;
        } else {
            showNotification('Stock maximum atteint', 'error');
            return;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart(cart);
    showNotification('Produit ajoute au panier', 'success');
}

function addToCartWithQuantity(productId) {
    const quantity = parseInt(document.getElementById('product-quantity').value);
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        const newQty = existingItem.quantity + quantity;
        if (newQty <= product.stock) {
            existingItem.quantity = newQty;
        } else {
            showNotification('Stock insuffisant', 'error');
            return;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    saveCart(cart);
    closeModal();
    showNotification('Produit ajoute au panier', 'success');
}

function updateCartQuantity(productId, delta) {
    let cart = getCart();
    const item = cart.find(i => i.id === productId);
    const products = getProducts();
    const product = products.find(p => p.id === productId);

    if (item && product) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        } else if (item.quantity > product.stock) {
            item.quantity = product.stock;
            showNotification('Stock maximum atteint', 'error');
        }
        saveCart(cart);
    }
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(i => i.id !== productId);
    saveCart(cart);
    showNotification('Produit retire du panier', 'info');
}

function updateCartUI() {
    const cart = getCart();
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666;">Votre panier est vide</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}"
                     onerror="this.src='https://via.placeholder.com/60x60?text=Image'">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${formatPrice(item.price)}</p>
                </div>
                <div class="cart-item-actions">
                    <button onclick="updateCartQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">&times;</button>
                </div>
            </div>
        `).join('');
    }
}

// Checkout
function updateCheckoutUI() {
    const cart = getCart();
    const checkoutItems = document.getElementById('checkout-items');
    const subtotal = document.getElementById('subtotal');
    const orderTotal = document.getElementById('order-total');

    const subtotalValue = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryCost = getDeliveryCost();

    subtotal.textContent = formatPrice(subtotalValue);
    document.getElementById('delivery-cost').textContent = formatPrice(deliveryCost);
    orderTotal.textContent = formatPrice(subtotalValue + deliveryCost);

    // Pre-fill user info if logged in
    const user = getCurrentUser();
    if (user) {
        document.getElementById('client-name').value = user.firstname + ' ' + user.lastname;
        document.getElementById('client-email').value = user.email;
        document.getElementById('client-phone').value = user.phone || '';
    }

    checkoutItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}"
                 onerror="this.src='https://via.placeholder.com/60x60?text=Image'">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.quantity} x ${formatPrice(item.price)}</p>
            </div>
        </div>
    `).join('');
}

function getDeliveryCost() {
    const delivery = document.querySelector('input[name="delivery"]:checked').value;
    switch (delivery) {
        case 'express': return 3500;
        case 'pickup': return 0;
        default: return 2000;
    }
}

function updateDelivery() {
    updateCheckoutUI();
}

function submitOrder(event) {
    event.preventDefault();

    const cart = getCart();
    if (cart.length === 0) {
        showNotification('Votre panier est vide', 'error');
        return;
    }

    const user = getCurrentUser();

    const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        userId: user ? user.id : null,
        client: {
            name: document.getElementById('client-name').value,
            phone: document.getElementById('client-phone').value,
            email: document.getElementById('client-email').value,
            address: document.getElementById('client-address').value,
            city: document.getElementById('client-city').value,
            wilaya: document.getElementById('client-wilaya').value
        },
        items: cart,
        delivery: document.querySelector('input[name="delivery"]:checked').value,
        deliveryCost: getDeliveryCost(),
        payment: document.querySelector('input[name="payment"]:checked').value,
        subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + getDeliveryCost(),
        status: 'pending'
    };

    // Update stock
    const products = getProducts();
    cart.forEach(cartItem => {
        const product = products.find(p => p.id === cartItem.id);
        if (product) {
            product.stock -= cartItem.quantity;
        }
    });
    localStorage.setItem('products', JSON.stringify(products));

    // Save order
    const orders = getOrders();
    orders.push(order);
    saveOrders(orders);

    // Clear cart
    saveCart([]);

    // Show success
    showNotification('Commande passee avec succes!', 'success');

    // Show order confirmation
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `
        <div style="text-align: center;">
            <h2 style="color: var(--success); margin-bottom: 20px;">Commande Confirmee!</h2>
            <p>Numero de commande: <strong>#${order.id}</strong></p>
            <p>Total: <strong>${formatPrice(order.total)}</strong></p>
            <p style="margin-top: 20px;">Un email de confirmation sera envoye a ${order.client.email}</p>
            <button onclick="closeModal(); showSection('home');"
                    style="margin-top: 20px; padding: 10px 30px; background: var(--primary); color: white; border: none; border-radius: 5px; cursor: pointer;">
                Retour a l'accueil
            </button>
        </div>
    `;
    document.getElementById('modal').classList.add('open');
}

// Wholesale Form
function submitWholesaleOrder(event) {
    event.preventDefault();
    showNotification('Demande envoyee! Nous vous contacterons bientot.', 'success');
    event.target.reset();
}

// Contact Form
function submitContact(event) {
    event.preventDefault();
    showNotification('Message envoye! Merci de nous avoir contacte.', 'success');
    event.target.reset();
}

// User Menu
function toggleUserMenu() {
    document.getElementById('user-dropdown').classList.toggle('open');
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.reload();
}

// Update header based on login status
function updateHeader() {
    const user = getCurrentUser();
    const headerActions = document.querySelector('.header-actions');

    if (user) {
        const initials = (user.firstname[0] + user.lastname[0]).toUpperCase();
        headerActions.innerHTML = `
            <button class="cart-btn" onclick="toggleCart()">
                Panier (<span id="cart-count">0</span>)
            </button>
            <div class="user-menu">
                <button class="user-btn" onclick="toggleUserMenu()">
                    <span class="user-avatar">${initials}</span>
                    <span>${user.firstname}</span>
                </button>
                <div id="user-dropdown" class="user-dropdown">
                    <a href="#">Mon Compte</a>
                    <a href="#">Mes Commandes</a>
                    <a href="#" onclick="logout()">Deconnexion</a>
                </div>
            </div>
            <a href="admin-login.html" class="admin-link">Admin</a>
        `;
    } else {
        headerActions.innerHTML = `
            <button class="cart-btn" onclick="toggleCart()">
                Panier (<span id="cart-count">0</span>)
            </button>
            <a href="auth.html" class="admin-link">Connexion</a>
            <a href="admin-login.html" class="admin-link">Admin</a>
        `;
    }
}

// Notifications
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeData();

    // Update header based on login
    updateHeader();

    const products = getProducts();

    // Render featured products (first 4)
    renderProducts('featured-products', products.slice(0, 4));

    // Render all products
    renderProducts('all-products', products);

    // Render wholesale products
    renderProducts('wholesale-products', products, true);

    // Update cart UI
    updateCartUI();

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.user-menu')) {
            const dropdown = document.getElementById('user-dropdown');
            if (dropdown) dropdown.classList.remove('open');
        }
    });
});

// Close modal on outside click
document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target.id === 'modal') {
        closeModal();
    }
});
