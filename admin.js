// WonderShop - Admin Panel

// Check admin authentication on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAdminAuth();
    loadDashboard();
});

function checkAdminAuth() {
    const adminSession = localStorage.getItem('adminSession');
    if (!adminSession) {
        window.location.href = 'admin-login.html';
        return;
    }

    const session = JSON.parse(adminSession);
    if (!session.loggedIn) {
        window.location.href = 'admin-login.html';
    }
}

function adminLogout() {
    localStorage.removeItem('adminSession');
    window.location.href = 'admin-login.html';
}

// Get data from localStorage
function getProducts() {
    return JSON.parse(localStorage.getItem('products')) || [];
}

function getOrders() {
    return JSON.parse(localStorage.getItem('orders')) || [];
}

function saveProducts(products) {
    localStorage.setItem('products', JSON.stringify(products));
}

function saveOrders(orders) {
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Format price in CFA
function formatPrice(price) {
    return price.toLocaleString('fr-FR') + ' FCFA';
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Navigation
function showAdminSection(sectionName) {
    document.querySelectorAll('.admin-main > section').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(`${sectionName}-section`).classList.remove('hidden');

    // Update active nav
    document.querySelectorAll('.admin-sidebar a').forEach(link => {
        link.classList.remove('active');
    });
    if (event && event.target) {
        event.target.classList.add('active');
    }

    // Refresh data
    switch (sectionName) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'products':
            loadProducts();
            break;
        case 'orders':
            loadOrders();
            break;
        case 'stock':
            loadStock();
            break;
        case 'add-product':
            resetProductForm();
            break;
    }
}

// Dashboard
function loadDashboard() {
    const products = getProducts();
    const orders = getOrders();

    // Stats
    document.getElementById('total-products').textContent = products.length;
    document.getElementById('total-orders').textContent = orders.length;
    document.getElementById('pending-orders').textContent = orders.filter(o => o.status === 'pending').length;
    document.getElementById('out-of-stock').textContent = products.filter(p => p.stock === 0).length;
    document.getElementById('low-stock').textContent = products.filter(p => p.stock > 0 && p.stock <= 10).length;

    const revenue = orders
        .filter(o => o.status !== 'cancelled')
        .reduce((sum, o) => sum + o.total, 0);
    document.getElementById('total-revenue').textContent = formatPrice(revenue);

    // Current date
    document.getElementById('current-date').textContent = new Date().toLocaleDateString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Recent orders
    const recentOrders = orders.slice(-5).reverse();
    document.getElementById('recent-orders').innerHTML = recentOrders.map(order => `
        <tr>
            <td>#${order.id}</td>
            <td>${order.client.name}</td>
            <td>${formatPrice(order.total)}</td>
            <td>${formatDate(order.date)}</td>
            <td><span class="status-badge ${order.status}">${getStatusLabel(order.status)}</span></td>
            <td>
                <button class="action-btn view" onclick="viewOrder(${order.id})">Voir</button>
            </td>
        </tr>
    `).join('') || '<tr><td colspan="6" style="text-align:center">Aucune commande</td></tr>';
}

function getStatusLabel(status) {
    const labels = {
        pending: 'En attente',
        confirmed: 'Confirmee',
        shipped: 'Expediee',
        delivered: 'Livree',
        cancelled: 'Annulee'
    };
    return labels[status] || status;
}

// Products Management
function loadProducts() {
    const products = getProducts();
    document.getElementById('products-table').innerHTML = products.map(product => `
        <tr>
            <td>
                <img src="${product.image}" alt="${product.name}"
                     style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;"
                     onerror="this.src='https://via.placeholder.com/50x50?text=Image'">
            </td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${formatPrice(product.price)}</td>
            <td>${formatPrice(product.wholesalePrice)}</td>
            <td class="${product.stock === 0 ? 'out-of-stock' : product.stock <= 10 ? 'low-stock' : ''}">${product.stock}</td>
            <td>
                <button class="action-btn edit" onclick="editProduct(${product.id})">Modifier</button>
                <button class="action-btn delete" onclick="deleteProduct(${product.id})">Supprimer</button>
            </td>
        </tr>
    `).join('');
}

function editProduct(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById('form-title').textContent = 'Modifier le Produit';
    document.getElementById('product-id').value = product.id;
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-category').value = product.category;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-wholesale').value = product.wholesalePrice;
    document.getElementById('product-stock').value = product.stock;
    document.getElementById('product-image').value = product.image;
    document.getElementById('product-description').value = product.description;

    showAdminSection('add-product');
}

function saveProduct(event) {
    event.preventDefault();

    const productId = document.getElementById('product-id').value;
    const products = getProducts();

    const productData = {
        name: document.getElementById('product-name').value,
        category: document.getElementById('product-category').value,
        price: parseInt(document.getElementById('product-price').value),
        wholesalePrice: parseInt(document.getElementById('product-wholesale').value),
        stock: parseInt(document.getElementById('product-stock').value),
        image: document.getElementById('product-image').value || 'https://via.placeholder.com/400x500?text=Produit',
        description: document.getElementById('product-description').value
    };

    if (productId) {
        // Update existing product
        const index = products.findIndex(p => p.id === parseInt(productId));
        if (index !== -1) {
            products[index] = { ...products[index], ...productData };
        }
        showNotification('Produit modifie avec succes', 'success');
    } else {
        // Add new product
        productData.id = Date.now();
        products.push(productData);
        showNotification('Produit ajoute avec succes', 'success');
    }

    saveProducts(products);
    resetProductForm();
    showAdminSection('products');
}

function deleteProduct(productId) {
    if (!confirm('Etes-vous sur de vouloir supprimer ce produit?')) return;

    let products = getProducts();
    products = products.filter(p => p.id !== productId);
    saveProducts(products);
    loadProducts();
    showNotification('Produit supprime', 'info');
}

function resetProductForm() {
    document.getElementById('form-title').textContent = 'Ajouter un Produit';
    document.getElementById('product-form').reset();
    document.getElementById('product-id').value = '';
}

// Orders Management
function loadOrders() {
    filterOrders();
}

function filterOrders() {
    const filter = document.getElementById('order-filter').value;
    let orders = getOrders();

    if (filter !== 'all') {
        orders = orders.filter(o => o.status === filter);
    }

    orders = orders.slice().reverse();

    document.getElementById('orders-table').innerHTML = orders.map(order => `
        <tr>
            <td>#${order.id}</td>
            <td>
                <strong>${order.client.name}</strong><br>
                <small>${order.client.phone}</small>
            </td>
            <td>${order.items.length} article(s)</td>
            <td>${formatPrice(order.total)}</td>
            <td>${getDeliveryLabel(order.delivery)}</td>
            <td>${formatDate(order.date)}</td>
            <td><span class="status-badge ${order.status}">${getStatusLabel(order.status)}</span></td>
            <td>
                <button class="action-btn view" onclick="viewOrder(${order.id})">Voir</button>
                <button class="action-btn edit" onclick="updateOrderStatus(${order.id})">Statut</button>
            </td>
        </tr>
    `).join('') || '<tr><td colspan="8" style="text-align:center">Aucune commande</td></tr>';
}

function getDeliveryLabel(delivery) {
    const labels = {
        standard: 'Standard',
        express: 'Express',
        pickup: 'Retrait'
    };
    return labels[delivery] || delivery;
}

function viewOrder(orderId) {
    const orders = getOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    document.getElementById('order-detail').innerHTML = `
        <h2>Commande #${order.id}</h2>
        <p><strong>Date:</strong> ${formatDate(order.date)}</p>
        <p><strong>Statut:</strong> <span class="status-badge ${order.status}">${getStatusLabel(order.status)}</span></p>

        <h3 style="margin-top: 20px;">Client</h3>
        <p><strong>Nom:</strong> ${order.client.name}</p>
        <p><strong>Tel:</strong> ${order.client.phone}</p>
        <p><strong>Email:</strong> ${order.client.email}</p>
        <p><strong>Adresse:</strong> ${order.client.address}, ${order.client.city}, ${order.client.wilaya}</p>

        <h3 style="margin-top: 20px;">Articles</h3>
        <table style="width: 100%; margin: 10px 0;">
            ${order.items.map(item => `
                <tr>
                    <td>${item.name}</td>
                    <td>x${item.quantity}</td>
                    <td style="text-align: right;">${formatPrice(item.price * item.quantity)}</td>
                </tr>
            `).join('')}
        </table>

        <div style="border-top: 1px solid #ddd; padding-top: 15px; margin-top: 15px;">
            <p><strong>Sous-total:</strong> ${formatPrice(order.subtotal)}</p>
            <p><strong>Livraison (${getDeliveryLabel(order.delivery)}):</strong> ${formatPrice(order.deliveryCost)}</p>
            <p style="font-size: 1.2rem;"><strong>Total:</strong> ${formatPrice(order.total)}</p>
            <p><strong>Paiement:</strong> ${order.payment === 'cash' ? 'A la livraison' : 'Virement Mobile Money'}</p>
        </div>
    `;

    document.getElementById('order-modal').classList.add('open');
}

function closeOrderModal() {
    document.getElementById('order-modal').classList.remove('open');
}

function updateOrderStatus(orderId) {
    const orders = getOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    const statuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
    const currentIndex = statuses.indexOf(order.status);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];

    const statusLabels = {
        pending: 'En attente',
        confirmed: 'Confirmee',
        shipped: 'Expediee',
        delivered: 'Livree',
        cancelled: 'Annulee'
    };

    if (confirm(`Changer le statut vers "${statusLabels[nextStatus]}"?`)) {
        order.status = nextStatus;
        saveOrders(orders);
        filterOrders();
        showNotification(`Statut mis a jour: ${statusLabels[nextStatus]}`, 'success');
    }
}

// Stock Management
function loadStock() {
    const products = getProducts();

    const outOfStock = products.filter(p => p.stock === 0).length;
    const lowStock = products.filter(p => p.stock > 0 && p.stock <= 10).length;
    const normalStock = products.filter(p => p.stock > 10).length;

    document.getElementById('stock-out').textContent = outOfStock;
    document.getElementById('stock-low').textContent = lowStock;
    document.getElementById('stock-normal').textContent = normalStock;

    // Sort by stock (lowest first)
    const sortedProducts = products.slice().sort((a, b) => a.stock - b.stock);

    document.getElementById('stock-table').innerHTML = sortedProducts.map(product => {
        let statusClass = '';
        let statusText = 'Normal';

        if (product.stock === 0) {
            statusClass = 'out-of-stock';
            statusText = 'Rupture';
        } else if (product.stock <= 10) {
            statusClass = 'low-stock';
            statusText = 'Faible';
        }

        return `
            <tr>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td class="${statusClass}">${product.stock}</td>
                <td><span class="${statusClass}">${statusText}</span></td>
                <td>
                    <div style="display: flex; gap: 5px; align-items: center;">
                        <input type="number" id="stock-${product.id}" value="${product.stock}"
                               style="width: 80px; padding: 5px; border: 1px solid #ddd; border-radius: 4px;">
                        <button class="action-btn edit" onclick="updateStock(${product.id})">Mettre a jour</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function updateStock(productId) {
    const newStock = parseInt(document.getElementById(`stock-${productId}`).value);
    if (isNaN(newStock) || newStock < 0) {
        showNotification('Valeur de stock invalide', 'error');
        return;
    }

    const products = getProducts();
    const product = products.find(p => p.id === productId);
    if (product) {
        product.stock = newStock;
        saveProducts(products);
        loadStock();
        showNotification('Stock mis a jour', 'success');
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

// Close modal on outside click
document.getElementById('order-modal').addEventListener('click', (e) => {
    if (e.target.id === 'order-modal') {
        closeOrderModal();
    }
});
