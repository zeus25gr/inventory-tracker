document.addEventListener('DOMContentLoaded', () => {
    const products = [
        // Ropa
        { id: 1, name: "Vestido Elegante", price: 89000, category: "Ropa", image: "https://via.placeholder.com/150" },
        { id: 2, name: "Blusa Moderna", price: 65000, category: "Ropa", image: "https://via.placeholder.com/150" },
        { id: 3, name: "Pantalón Premium", price: 75000, category: "Ropa", image: "https://via.placeholder.com/150" },
        { id: 4, name: "Chaqueta Estilo", price: 120000, category: "Ropa", image: "https://via.placeholder.com/150" },
        // Papelería
        { id: 5, name: "Set de Cuadernos", price: 35000, category: "Papeleria", image: "https://via.placeholder.com/150" },
        { id: 6, name: "Agenda Ejecutiva", price: 45000, category: "Papeleria", image: "https://via.placeholder.com/150" },
        { id: 7, name: "Kit de Plumas", price: 28000, category: "Papeleria", image: "https://via.placeholder.com/150" },
        { id: 8, name: "Organizador", price: 38000, category: "Papeleria", image: "https://via.placeholder.com/150" },
        // Perfumes
        { id: 9, name: "CHANEL N°5", price: 95000, category: "Perfumes", image: "https://via.placeholder.com/150" },
        { id: 10, name: "CHANEL COCO", price: 85000, category: "Perfumes", image: "https://via.placeholder.com/150" },
        { id: 11, name: "EAU DE PARFUM", price: 78000, category: "Perfumes", image: "https://via.placeholder.com/150" },
        { id: 12, name: "PERFUME LUXURY", price: 110000, category: "Perfumes", image: "https://via.placeholder.com/150" },
        // Maquillaje
        { id: 13, name: "Kit de Maquillaje", price: 125000, category: "Maquillaje", image: "https://via.placeholder.com/150" },
        { id: 14, name: "Paleta de Sombras", price: 68000, category: "Maquillaje", image: "https://via.placeholder.com/150" },
        { id: 15, name: "Labiales Premium", price: 42000, category: "Maquillaje", image: "https://via.placeholder.com/150" },
        { id: 16, name: "Base de Maquillaje", price: 55000, category: "Maquillaje", image: "https://via.placeholder.com/150" },
    ];

    const productGrid = document.getElementById('product-grid');
    const cartCount = document.getElementById('cart-count');
    const cartModal = document.getElementById('cart-modal');
    const closeCartBtn = document.querySelector('.close-cart');
    const cartIcon = document.querySelector('.cart-icon');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const searchInput = document.getElementById('search-input');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const themeToggle = document.getElementById('theme-toggle');
    const checkoutBtn = document.getElementById('checkout-btn');
    const contactForm = document.getElementById('contact-form');
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const mainNav = document.querySelector('.main-nav');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Theme switcher
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.body.classList.add(currentTheme);
        if (currentTheme === 'dark-mode') {
            themeToggle.textContent = '☀️';
        }
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        let theme = 'light-mode';
        if (document.body.classList.contains('dark-mode')) {
            theme = 'dark-mode';
            themeToggle.textContent = '☀️';
        } else {
            themeToggle.textContent = '🌙';
        }
        localStorage.setItem('theme', theme);
    });

    function displayProducts(productsToDisplay) {
        productGrid.innerHTML = '';
        productsToDisplay.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>$${product.price.toLocaleString()}</p>
                <button class="add-to-cart-btn" data-id="${product.id}">Agregar al carrito</button>
            `;
            productGrid.appendChild(productCard);
        });
    }

    function updateCart() {
        cartItemsContainer.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${(item.price * item.quantity).toLocaleString()}</p>
                    <div class="quantity-controls">
                        <button class="quantity-btn" data-id="${item.id}" data-action="decrease">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button>
                    </div>
                </div>
                <button class="remove-from-cart-btn" data-id="${item.id}">&times;</button>
            `;
            cartItemsContainer.appendChild(cartItem);
            total += item.price * item.quantity;
        });
        cartTotalPrice.textContent = `$${total.toLocaleString()}`;
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    productGrid.addEventListener('click', e => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const productId = parseInt(e.target.dataset.id);
            const product = products.find(p => p.id === productId);
            const cartItem = cart.find(item => item.id === productId);
            if (cartItem) {
                cartItem.quantity++;
            } else {
                cart.push({ ...product, quantity: 1 });
            }
            updateCart();
        }
    });

    cartItemsContainer.addEventListener('click', e => {
        const productId = parseInt(e.target.dataset.id);
        if (e.target.classList.contains('quantity-btn')) {
            const action = e.target.dataset.action;
            const cartItem = cart.find(item => item.id === productId);
            if (action === 'increase') {
                cartItem.quantity++;
            } else if (action === 'decrease') {
                cartItem.quantity--;
                if (cartItem.quantity === 0) {
                    cart = cart.filter(item => item.id !== productId);
                }
            }
        } else if (e.target.classList.contains('remove-from-cart-btn')) {
            cart = cart.filter(item => item.id !== productId);
        }
        updateCart();
    });

    cartIcon.addEventListener('click', () => cartModal.classList.add('open'));
    closeCartBtn.addEventListener('click', () => cartModal.classList.remove('open'));

    searchInput.addEventListener('input', e => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm));
        displayProducts(filteredProducts);
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.dataset.category;
            if (category === 'all') {
                displayProducts(products);
            } else {
                const filteredProducts = products.filter(p => p.category === category);
                displayProducts(filteredProducts);
            }
        });
    });

    displayProducts(products);
    updateCart();

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert("Tu carrito está vacío.");
            return;
        }

        let message = "Hola AKGR-STORE, estoy interesado en los siguientes productos:\n\n";
        let total = 0;
        cart.forEach(item => {
            message += `${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toLocaleString()}\n`;
            total += item.price * item.quantity;
        });
        message += `\n*Total: $${total.toLocaleString()}*`;

        const whatsappUrl = `https://api.whatsapp.com/send?phone=573174361098&text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    });

    contactForm.addEventListener('submit', e => {
        e.preventDefault();
        alert("¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.");
        contactForm.reset();
    });

    hamburgerMenu.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });
});
