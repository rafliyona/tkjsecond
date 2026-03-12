// Product Data - Load from localStorage or use defaults
let products = JSON.parse(localStorage.getItem('tkj_products')) || [
    {
        id: 1,
        category: 'router',
        title: 'Cisco Router 2901',
        description: 'Router enterprise grade dengan performa tinggi',
        price: 2500000,
        icon: '🌐',
        imageUrl: null,
        condition: 'Sangat Baik'
    },
    {
        id: 2,
        category: 'router',
        title: 'MikroTik RB951Ui-2HnD',
        description: 'Router wireless dengan 5 port ethernet',
        price: 750000,
        icon: '📡',
        imageUrl: null,
        condition: 'Baik'
    },
    {
        id: 3,
        category: 'router',
        title: 'TP-Link TL-WR940N',
        description: 'Wireless router 450Mbps untuk home & office',
        price: 150000,
        icon: '📶',
        imageUrl: null,
        condition: 'Sangat Baik'
    },
    {
        id: 4,
        category: 'laptop',
        title: 'Lenovo ThinkPad T440',
        description: 'Intel Core i5, 8GB RAM, 256GB SSD',
        price: 3500000,
        icon: '💻',
        imageUrl: null,
        condition: 'Baik'
    },
    {
        id: 5,
        category: 'laptop',
        title: 'Dell Latitude E7450',
        description: 'Intel Core i7, 16GB RAM, 512GB SSD',
        price: 4200000,
        icon: '💻',
        imageUrl: null,
        condition: 'Sangat Baik'
    },
    {
        id: 6,
        category: 'laptop',
        title: 'HP EliteBook 840 G3',
        description: 'Intel Core i5, 8GB RAM, 256GB SSD',
        price: 3800000,
        icon: '💻',
        imageUrl: null,
        condition: 'Baik'
    },
    {
        id: 7,
        category: 'pc',
        title: 'PC Rakitan Core i5',
        description: 'Intel Core i5, 16GB RAM, GTX 1050Ti',
        price: 5500000,
        icon: '🖥️',
        imageUrl: null,
        condition: 'Sangat Baik'
    },
    {
        id: 8,
        category: 'pc',
        title: 'Dell Optiplex 7040',
        description: 'Intel Core i7, 16GB RAM, 512GB SSD',
        price: 4500000,
        icon: '🖥️',
        imageUrl: null,
        condition: 'Baik'
    },
    {
        id: 9,
        category: 'router',
        title: 'Cisco Switch 2960',
        description: '24-port managed switch untuk network enterprise',
        price: 1800000,
        icon: '🔗',
        imageUrl: null,
        condition: 'Baik'
    },
    {
        id: 10,
        category: 'accessories',
        title: 'Crimping Tool Kit',
        description: 'Set lengkap crimping tool dengan tester',
        price: 250000,
        icon: '🔧',
        imageUrl: null,
        condition: 'Sangat Baik'
    },
    {
        id: 11,
        category: 'accessories',
        title: 'UTP Cable Cat6 100m',
        description: 'Kabel UTP Cat6 berkualitas tinggi',
        price: 450000,
        icon: '🔌',
        imageUrl: null,
        condition: 'Baru'
    },
    {
        id: 12,
        category: 'accessories',
        title: 'Patch Panel 24 Port',
        description: 'Patch panel Cat6 untuk rack mounting',
        price: 350000,
        icon: '📦',
        imageUrl: null,
        condition: 'Baik'
    }
];

// Save default products to localStorage if not exists
if (!localStorage.getItem('tkj_products')) {
    localStorage.setItem('tkj_products', JSON.stringify(products));
}

// Shopping Cart
let cart = [];

// Current User
let currentUser = null;

// =========================
// Authentication System
// =========================

function checkLoginStatus() {
    const savedUser = localStorage.getItem('tkj_current_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
}

function updateUIForLoggedInUser() {
    const loginBtn = document.getElementById('login-btn');
    const userMenu = document.getElementById('user-menu');
    const userName = document.getElementById('user-name');

    if (currentUser) {
        loginBtn.style.display = 'none';
        userMenu.style.display = 'block';
        userName.textContent = currentUser.name;
    } else {
        loginBtn.style.display = 'block';
        userMenu.style.display = 'none';
    }
}

function register(name, email, password) {
    const users = JSON.parse(localStorage.getItem('tkj_users')) || [];

    // Check if user already exists
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'Email sudah terdaftar!' };
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password, // In real app, this should be hashed
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('tkj_users', JSON.stringify(users));

    return { success: true, message: 'Registrasi berhasil! Silakan login.' };
}

function login(email, password) {
    const users = JSON.parse(localStorage.getItem('tkj_users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = {
            id: user.id,
            name: user.name,
            email: user.email
        };
        localStorage.setItem('tkj_current_user', JSON.stringify(currentUser));
        updateUIForLoggedInUser();
        return { success: true, message: `Selamat datang, ${user.name}!` };
    }

    return { success: false, message: 'Email atau password salah!' };
}

function logout() {
    currentUser = null;
    localStorage.removeItem('tkj_current_user');
    updateUIForLoggedInUser();
    showNotification('Anda telah logout');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkLoginStatus();
    renderProducts();
    setupEventListeners();
    updateCartDisplay();
});

// Render Products
function renderProducts(filter = 'all') {
    const productGrid = document.getElementById('product-grid');
    const filteredProducts = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    productGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image" style="${product.imageUrl ? 'font-size: 1rem;' : ''}">
                ${product.imageUrl ? `<img src="${product.imageUrl}" alt="${product.title}" style="width: 100%; height: 100%; object-fit: cover;">` : product.icon}
                <span class="product-badge">${product.condition}</span>
            </div>
            <div class="product-content">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-title">${product.title}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price">Rp ${formatPrice(product.price)}</div>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        Tambah
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Get Category Name
function getCategoryName(category) {
    const categories = {
        'router': 'Router & Switch',
        'laptop': 'Laptop',
        'pc': 'Komputer & PC',
        'accessories': 'Aksesori'
    };
    return categories[category] || category;
}

// Format Price
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Setup Event Listeners
function setupEventListeners() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.filter);
        });
    });

    // Category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => {
                const filterBtn = document.querySelector(`[data-filter="${category}"]`);
                if (filterBtn) filterBtn.click();
            }, 500);
        });
    });

    // =========================
    // Login/Register Modals
    // =========================

    const loginBtn = document.getElementById('login-btn');
    const loginModal = document.getElementById('login-modal');
    const registerModal = document.getElementById('register-modal');
    const closeLogin = document.getElementById('close-login');
    const closeRegister = document.getElementById('close-register');
    const showRegister = document.getElementById('show-register');
    const showLogin = document.getElementById('show-login');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    loginBtn.addEventListener('click', () => {
        loginModal.classList.add('active');
    });

    closeLogin.addEventListener('click', () => {
        loginModal.classList.remove('active');
    });

    closeRegister.addEventListener('click', () => {
        registerModal.classList.remove('active');
    });

    showRegister.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.classList.remove('active');
        registerModal.classList.add('active');
    });

    showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        registerModal.classList.remove('active');
        loginModal.classList.add('active');
    });

    loginModal.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.classList.remove('active');
        }
    });

    registerModal.addEventListener('click', (e) => {
        if (e.target === registerModal) {
            registerModal.classList.remove('active');
        }
    });

    // Login form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        const result = login(email, password);
        showNotification(result.message);

        if (result.success) {
            loginModal.classList.remove('active');
            loginForm.reset();
        }
    });

    // Register form submission
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const confirm = document.getElementById('register-confirm').value;

        if (password !== confirm) {
            showNotification('Password tidak cocok!');
            return;
        }

        const result = register(name, email, password);
        showNotification(result.message);

        if (result.success) {
            registerModal.classList.remove('active');
            registerForm.reset();
            // Auto open login modal
            setTimeout(() => {
                loginModal.classList.add('active');
            }, 500);
        }
    });

    // =========================
    // User Dropdown Menu
    // =========================

    const userBtn = document.getElementById('user-btn');
    const userDropdown = document.getElementById('user-dropdown');
    const profileLink = document.getElementById('profile-link');
    const ordersLink = document.getElementById('orders-link');
    const logoutLink = document.getElementById('logout-link');

    if (userBtn) {
        userBtn.addEventListener('click', () => {
            userDropdown.classList.toggle('active');
        });
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (userDropdown && !e.target.closest('.user-menu')) {
            userDropdown.classList.remove('active');
        }
    });

    if (profileLink) {
        profileLink.addEventListener('click', (e) => {
            e.preventDefault();
            userDropdown.classList.remove('active');
            showProfile();
        });
    }

    if (ordersLink) {
        ordersLink.addEventListener('click', (e) => {
            e.preventDefault();
            userDropdown.classList.remove('active');
            showOrders();
        });
    }

    if (logoutLink) {
        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            userDropdown.classList.remove('active');
            logout();
        });
    }

    // =========================
    // Cart modal
    // =========================

    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.getElementById('close-cart');

    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('active');
        renderCart();
    });

    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });

    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });

    // Checkout button in cart modal
    const checkoutBtnInCart = cartModal.querySelector('.btn-primary');
    checkoutBtnInCart.addEventListener('click', () => {
        if (!currentUser) {
            showNotification('Silakan login terlebih dahulu!');
            cartModal.classList.remove('active');
            setTimeout(() => {
                loginModal.classList.add('active');
            }, 300);
            return;
        }

        if (cart.length === 0) {
            showNotification('Keranjang Anda kosong!');
            return;
        }

        cartModal.classList.remove('active');
        showCheckout();
    });

    // =========================
    // Admin modal
    // =========================

    const adminBtn = document.getElementById('admin-btn');
    const adminModal = document.getElementById('admin-modal');
    const closeAdmin = document.getElementById('close-admin');
    const cancelAdmin = document.getElementById('cancel-admin');
    const adminForm = document.getElementById('admin-form');
    const productImageInput = document.getElementById('product-image');
    const imagePreview = document.getElementById('image-preview');

    let currentImageData = null;

    adminBtn.addEventListener('click', () => {
        adminModal.classList.add('active');
    });

    closeAdmin.addEventListener('click', () => {
        adminModal.classList.remove('active');
        resetAdminForm();
    });

    cancelAdmin.addEventListener('click', () => {
        adminModal.classList.remove('active');
        resetAdminForm();
    });

    adminModal.addEventListener('click', (e) => {
        if (e.target === adminModal) {
            adminModal.classList.remove('active');
            resetAdminForm();
        }
    });

    // Image preview
    productImageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            // Check file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('Ukuran file terlalu besar! Maksimal 5MB.');
                productImageInput.value = '';
                return;
            }

            // Check file type
            if (!file.type.startsWith('image/')) {
                alert('File harus berupa gambar!');
                productImageInput.value = '';
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                currentImageData = e.target.result;
                imagePreview.innerHTML = `<img src="${currentImageData}" alt="Preview">`;
            };
            reader.readAsDataURL(file);
        }
    });

    // Admin form submission
    adminForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const newProduct = {
            id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
            category: document.getElementById('product-category').value,
            title: document.getElementById('product-title').value,
            description: document.getElementById('product-description').value,
            price: parseInt(document.getElementById('product-price').value),
            icon: getCategoryIcon(document.getElementById('product-category').value),
            imageUrl: currentImageData,
            condition: document.getElementById('product-condition').value
        };

        products.push(newProduct);
        localStorage.setItem('tkj_products', JSON.stringify(products));

        renderProducts();
        adminModal.classList.remove('active');
        resetAdminForm();

        showNotification(`${newProduct.title} berhasil ditambahkan!`);

        // Scroll to products section
        setTimeout(() => {
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        }, 500);
    });

    // =========================
    // Contact form
    // =========================

    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Terima kasih! Pesan Anda telah dikirim. Tim kami akan segera menghubungi Anda.');
        contactForm.reset();
    });

    // =========================
    // Smooth scroll for nav links
    // =========================

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }

            // Update active state
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Update active nav on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartDisplay();
    showNotification(`${product.title} ditambahkan ke keranjang!`);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
    renderCart();
}

// Update Cart Display
function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Render Cart
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Keranjang Anda kosong</p>';
        cartTotal.textContent = 'Rp 0';
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartItems.innerHTML = cart.map(item => `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md); margin-bottom: 1rem;">
            <div style="flex: 1;">
                <div style="font-weight: 600; margin-bottom: 0.25rem;">${item.title}</div>
                <div style="color: var(--text-tertiary); font-size: 0.9rem;">
                    Rp ${formatPrice(item.price)} x ${item.quantity}
                </div>
            </div>
            <div style="display: flex; align-items: center; gap: 1rem;">
                <div style="font-weight: 700; font-size: 1.1rem;">
                    Rp ${formatPrice(item.price * item.quantity)}
                </div>
                <button onclick="removeFromCart(${item.id})" style="background: var(--accent); color: white; border: none; padding: 0.5rem 1rem; border-radius: var(--radius-sm); cursor: pointer;">
                    Hapus
                </button>
            </div>
        </div>
    `).join('');

    cartTotal.textContent = `Rp ${formatPrice(total)}`;
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: var(--gradient-primary);
        color: white;
        padding: 1rem 2rem;
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Reset Admin Form
function resetAdminForm() {
    document.getElementById('admin-form').reset();
    document.getElementById('image-preview').innerHTML = `
        <div class="preview-placeholder">
            <span class="preview-icon">📷</span>
            <span class="preview-text">Klik untuk upload foto produk</span>
        </div>
    `;
    currentImageData = null;
}

// Get Category Icon
function getCategoryIcon(category) {
    const icons = {
        'router': '🌐',
        'laptop': '💻',
        'pc': '🖥️',
        'accessories': '🔌'
    };
    return icons[category] || '📦';
}

// =========================
// Checkout Functions
// =========================

function showCheckout() {
    const checkoutModal = document.getElementById('checkout-modal');
    const checkoutForm = document.getElementById('checkout-form');
    const checkoutItems = document.getElementById('checkout-items');
    const checkoutTotal = document.getElementById('checkout-total');

    // Pre-fill user data
    if (currentUser) {
        document.getElementById('checkout-name').value = currentUser.name || '';
        document.getElementById('checkout-email').value = currentUser.email || '';
    }

    // Render checkout items
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.title} x ${item.quantity}</span>
            <span>Rp ${formatPrice(item.price * item.quantity)}</span>
        </div>
    `).join('');

    checkoutTotal.textContent = `Rp ${formatPrice(total)}`;

    // Show modal
    checkoutModal.classList.add('active');

    // Handle form submission
    checkoutForm.onsubmit = (e) => {
        e.preventDefault();
        processCheckout();
    };

    // Handle close button
    const closeCheckout = document.getElementById('close-checkout');
    closeCheckout.onclick = () => {
        checkoutModal.classList.remove('active');
    };

    checkoutModal.onclick = (e) => {
        if (e.target === checkoutModal) {
            checkoutModal.classList.remove('active');
        }
    };
}

function processCheckout() {
    const orderData = {
        id: Date.now(),
        userId: currentUser.id,
        items: cart.map(item => ({
            id: item.id,
            title: item.title,
            price: item.price,
            quantity: item.quantity
        })),
        customerInfo: {
            name: document.getElementById('checkout-name').value,
            phone: document.getElementById('checkout-phone').value,
            email: document.getElementById('checkout-email').value,
            address: document.getElementById('checkout-address').value,
            city: document.getElementById('checkout-city').value,
            postal: document.getElementById('checkout-postal').value
        },
        payment: document.querySelector('input[name="payment"]:checked').value,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    // Save order
    const orders = JSON.parse(localStorage.getItem('tkj_orders')) || [];
    orders.push(orderData);
    localStorage.setItem('tkj_orders', JSON.stringify(orders));

    // Clear cart
    cart = [];
    updateCartDisplay();

    // Close modal
    document.getElementById('checkout-modal').classList.remove('active');

    // Show success message
    showNotification('Pesanan berhasil dibuat! ID: #' + orderData.id);

    // Reset form
    document.getElementById('checkout-form').reset();

    // Show orders after a delay
    setTimeout(() => {
        showOrders();
    }, 1000);
}

// =========================
// Profile Functions
// =========================

function showProfile() {
    if (!currentUser) {
        showNotification('Silakan login terlebih dahulu!');
        return;
    }

    const profileModal = document.getElementById('profile-modal');
    const profileName = document.getElementById('profile-name');
    const profileEmail = document.getElementById('profile-email');
    const totalOrders = document.getElementById('total-orders');

    profileName.textContent = currentUser.name;
    profileEmail.textContent = currentUser.email;

    // Get orders count
    const orders = JSON.parse(localStorage.getItem('tkj_orders')) || [];
    const userOrders = orders.filter(order => order.userId === currentUser.id);
    totalOrders.textContent = userOrders.length;

    profileModal.classList.add('active');

    // Handle close button
    const closeProfile = document.getElementById('close-profile');
    closeProfile.onclick = () => {
        profileModal.classList.remove('active');
    };

    profileModal.onclick = (e) => {
        if (e.target === profileModal) {
            profileModal.classList.remove('active');
        }
    };
}

// =========================
// Orders Functions
// =========================

function showOrders() {
    if (!currentUser) {
        showNotification('Silakan login terlebih dahulu!');
        return;
    }

    const ordersModal = document.getElementById('orders-modal');
    const ordersList = document.getElementById('orders-list');

    // Get user orders
    const orders = JSON.parse(localStorage.getItem('tkj_orders')) || [];
    const userOrders = orders.filter(order => order.userId === currentUser.id);

    if (userOrders.length === 0) {
        ordersList.innerHTML = '<p class="empty-orders">Belum ada pesanan</p>';
    } else {
        ordersList.innerHTML = userOrders.map(order => {
            const date = new Date(order.createdAt).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });

            return `
                <div class="order-card">
                    <div class="order-header">
                        <span class="order-id">#${order.id}</span>
                        <span class="order-status ${order.status}">${order.status === 'pending' ? 'Pending' : 'Selesai'}</span>
                    </div>
                    <div class="order-items">
                        ${order.items.map(item => `
                            <div class="order-item">
                                <span>${item.title} x ${item.quantity}</span>
                                <span>Rp ${formatPrice(item.price * item.quantity)}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="order-footer">
                        <span class="order-date">📅 ${date}</span>
                        <span class="order-total">Rp ${formatPrice(order.total)}</span>
                    </div>
                </div>
            `;
        }).reverse().join('');
    }

    ordersModal.classList.add('active');

    // Handle close button
    const closeOrders = document.getElementById('close-orders');
    closeOrders.onclick = () => {
        ordersModal.classList.remove('active');
    };

    ordersModal.onclick = (e) => {
        if (e.target === ordersModal) {
            ordersModal.classList.remove('active');
        }
    };
}

// Add animations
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
