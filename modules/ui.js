/**
 * UI Module
 * Patas e Copos Adega - User Interface Management
 */

class UIModule {
    constructor() {
        this.productsModule = null;
        this.cartModule = null;
        this.apiService = null;
        this.currentView = 'products';
        this.isStockPanelOpen = false;
        this.searchTimeout = null;
        this.animations = new Map();
    }

    /**
     * Initialize UI module
     */
    initialize(productsModule, cartModule, apiService) {
        console.log('🎨 UIModule initialize called');
        this.productsModule = productsModule;
        this.cartModule = cartModule;
        this.apiService = apiService;
        
        console.log('📡 Setting up event listeners...');
        this.setupEventListeners();
        console.log('📡 Setting up global event handlers...');
        this.setupGlobalEventHandlers();
        this.initializeAnimations();
        
        console.log('✅ UIModule initialized');
        this.emit('ui:initialized', {});
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Cart button
        const cartBtn = document.getElementById('cartBtn');
        if (cartBtn) {
            cartBtn.addEventListener('click', () => this.cartModule.toggleCart());
        }

        // Search functionality
        this.setupSearch();

        // Category filters
        this.setupCategoryFilters();

        // Sorting
        this.setupSorting();

        // Mobile menu
        this.setupMobileMenu();
    }

    /**
     * Setup global event handlers
     */
    setupGlobalEventHandlers() {
        // Listen to product events
        if (this.productsModule) {
            this.productsModule.on('products:loaded', (data) => {
                console.log('📨 UI received products:loaded event:', data);
                this.renderProducts(data.products);
            });

            this.productsModule.on('products:searched', (data) => {
                this.renderProducts(data.results);
                this.updateSearchInfo(data.query, data.results.length);
            });

            this.productsModule.on('products:filtered', (data) => {
                this.renderProducts(data.results);
                this.updateFilterInfo(data.category, data.results.length);
            });

            this.productsModule.on('products:loading', (data) => {
                this.toggleLoading(data.loading);
            });
        }

        // Listen to cart events
        if (this.cartModule) {
            this.cartModule.on('cart:item-added', (data) => {
                this.showNotification('Produto adicionado ao carrinho!', 'success');
                this.animateProductAdd(data.productId);
            });

            this.cartModule.on('cart:item-removed', (data) => {
                this.showNotification('Produto removido do carrinho', 'info');
            });

            this.cartModule.on('cart:error', (data) => {
                this.showNotification(data.message, 'error');
            });

            this.cartModule.on('cart:order-completed', (data) => {
                this.showNotification('Pedido realizado com sucesso! 🎉', 'success');
                this.showOrderConfirmation(data.order);
            });

            this.cartModule.on('cart:order-error', (data) => {
                this.showNotification(`Erro ao realizar pedido: ${data.error}`, 'error');
            });
        }
    }

    /**
     * Initialize animations
     */
    initializeAnimations() {
        // Product card animations
        this.animations.set('productFadeIn', {
            keyframes: [
                { opacity: 0, transform: 'translateY(20px)' },
                { opacity: 1, transform: 'translateY(0)' }
            ],
            options: { duration: 500, easing: 'ease-out' }
        });

        // Cart bounce animation
        this.animations.set('cartBounce', {
            keyframes: [
                { transform: 'scale(1)' },
                { transform: 'scale(1.2)' },
                { transform: 'scale(1)' }
            ],
            options: { duration: 300, easing: 'ease-in-out' }
        });

        // Notification slide in
        this.animations.set('notificationSlide', {
            keyframes: [
                { transform: 'translateX(100%)', opacity: 0 },
                { transform: 'translateX(0)', opacity: 1 }
            ],
            options: { duration: 300, easing: 'ease-out' }
        });
    }

    /**
     * Render products grid - Layout simples
     */
    renderProducts(products) {
        console.log('🎨 renderProducts called with:', products);
        
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) {
            console.error('❌ Elemento productsGrid não encontrado');
            console.log('🔍 Procurando elemento com id "productsGrid"...');
            const allElements = document.querySelectorAll('[id*="product"]');
            console.log('📋 Elementos encontrados:', allElements.length);
            return;
        }

        console.log('✅ Elemento productsGrid encontrado:', productsGrid);
        console.log('📦 Produtos para renderizar:', products.length);

        if (products.length === 0) {
            console.log('⚠️ Nenhum produto para renderizar');
            productsGrid.innerHTML = `
                <div class="no-products">
                    <h3>Nenhum produto encontrado</h3>
                    <p>Tente recarregar a página</p>
                </div>
            `;
            return;
        }

        const productsHtml = products.map((product, index) => {
            const isAvailable = product.stock > 0;
            console.log(`📦 Renderizando produto ${index + 1}:`, product);
            
            // Determinar a imagem: URL real ou emoji
            let imageContent = '';
            if (product.image && product.image.startsWith('http')) {
                imageContent = `<img src="${product.image}" alt="${product.name}" class="product-image-luxury" />`;
            } else {
                imageContent = `<div class="product-emoji-luxury">${product.image || '🍷'}</div>`;
            }
            
            return `
                <div class="product-card-luxury" 
                     data-product-id="${product.id}">
                    <div class="product-badge-luxury">${product.category || 'Premium'}</div>
                    <div class="product-image-container-luxury">
                        ${imageContent}
                        <div class="product-overlay-luxury">
                            <div class="product-overlay-content">
                                <h4 class="product-name-overlay">${product.name}</h4>
                                <p class="product-description-overlay">${product.description || 'Produto premium'}</p>
                            </div>
                        </div>
                    </div>
                    <div class="product-info-luxury">
                        <h3 class="product-name-luxury">${product.name}</h3>
                        <p class="product-category-luxury">${product.category || 'Premium'}</p>
                        <div class="product-price-container-luxury">
                            <span class="product-price-luxury">R$ ${product.price.toFixed(2)}</span>
                            ${isAvailable ? '<span class="stock-badge">Disponível</span>' : '<span class="stock-badge unavailable">Indisponível</span>'}
                        </div>
                        <button class="add-to-cart-luxury" 
                                onclick="uiModule.handleAddToCart(${product.id})"
                                ${!isAvailable ? 'disabled' : ''}>
                            ${isAvailable ? '🛒 Adicionar ao Carrinho' : '❌ Indisponível'}
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        console.log('🎨 HTML gerado, tamanho:', productsHtml.length);
        productsGrid.innerHTML = productsHtml;
        console.log('✅ Produtos renderizados com sucesso');
    }

    /**
     * Add interactive effects to product cards
     */
    addProductCardEffects() {
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    /**
     * Handle add to cart button click
     */
    async handleAddToCart(productId) {
        const button = document.querySelector(`[data-product-id="${productId}"] .add-to-cart-luxury`);
        if (!button) return;

        // Show loading state
        const originalText = button.textContent;
        button.textContent = '⏳ Adicionando...';
        button.disabled = true;

        try {
            const success = await this.cartModule.addItem(productId, 1);
            
            if (success) {
                // Animate cart button
                this.animateCartButton();
                // Show success feedback
                this.showNotification('Produto adicionado ao carrinho!', 'success');
            }
        } catch (error) {
            console.error('Error adding to cart:', error);
            this.showNotification('Erro ao adicionar produto', 'error');
        } finally {
            // Restore button state
            button.textContent = originalText;
            button.disabled = false;
        }
    }

    /**
     * Animate cart button when item is added
     */
    animateCartButton() {
        const cartBtn = document.getElementById('cartFloatBtn');
        if (cartBtn) {
            cartBtn.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cartBtn.style.transform = 'scale(1)';
            }, 200);
        }
    }

    /**
     * Animate product addition
     */
    animateProductAdd(productId) {
        const productCard = document.querySelector(`[data-product-id="${productId}"]`);
        if (!productCard) return;

        const animation = this.animations.get('productFadeIn');
        productCard.animate(animation.keyframes, animation.options);
    }

    /**
     * Setup search functionality
     */
    setupSearch() {
        // Create search bar if it doesn't exist
        const productsSection = document.querySelector('.products .section-header');
        if (productsSection && !document.getElementById('searchBar')) {
            const searchBarHtml = `
                <div class="search-container">
                    <input type="text" 
                           id="searchBar" 
                           placeholder="🔍 Buscar produtos..." 
                           class="search-input">
                    <button id="clearSearch" class="clear-search-btn" style="display: none;">
                        ✕
                    </button>
                </div>
            `;
            productsSection.insertAdjacentHTML('afterend', searchBarHtml);
        }

        const searchBar = document.getElementById('searchBar');
        const clearSearchBtn = document.getElementById('clearSearch');

        if (searchBar) {
            searchBar.addEventListener('input', (e) => {
                clearTimeout(this.searchTimeout);
                const query = e.target.value;
                
                // Show/hide clear button
                if (clearSearchBtn) {
                    clearSearchBtn.style.display = query ? 'block' : 'none';
                }

                // Debounce search
                this.searchTimeout = setTimeout(() => {
                    this.productsModule.searchProducts(query);
                }, 300);
            });
        }

        if (clearSearchBtn) {
            clearSearchBtn.addEventListener('click', () => {
                searchBar.value = '';
                clearSearchBtn.style.display = 'none';
                this.productsModule.searchProducts('');
            });
        }
    }

    /**
     * Setup category filters
     */
    setupCategoryFilters() {
        const categories = this.productsModule?.categories || [];
        const productsSection = document.querySelector('.products');
        
        if (productsSection && categories.length > 0) {
            // Create filter bar
            const filterBarHtml = `
                <div class="filter-bar">
                    <div class="filter-label">Filtrar por:</div>
                    <div class="filter-buttons">
                        <button class="filter-btn active" data-category="all">
                            Todos
                        </button>
                        ${categories.map(category => `
                            <button class="filter-btn" data-category="${category}">
                                ${category}
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
            
            const productsGrid = document.getElementById('productsGrid');
            if (productsGrid) {
                productsGrid.insertAdjacentHTML('beforebegin', filterBarHtml);
            }

            // Add filter event listeners
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    // Update active state
                    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');
                    
                    // Apply filter
                    const category = e.target.dataset.category;
                    this.productsModule.filterByCategory(category);
                });
            });
        }
    }

    /**
     * Setup sorting functionality
     */
    setupSorting() {
        // Create sort controls
        const productsSection = document.querySelector('.products');
        if (productsSection && !document.getElementById('sortControls')) {
            const sortHtml = `
                <div class="sort-controls" id="sortControls">
                    <label for="sortSelect">Ordenar por:</label>
                    <select id="sortSelect" class="sort-select">
                        <option value="name">Nome</option>
                        <option value="price">Preço</option>
                    </select>
                    <button id="sortOrder" class="sort-order-btn" title="Inverter ordem">
                        ↑
                    </button>
                </div>
            `;
            
            const filterBar = document.querySelector('.filter-bar');
            if (filterBar) {
                filterBar.insertAdjacentHTML('afterend', sortHtml);
            }

            // Add sort event listeners
            const sortSelect = document.getElementById('sortSelect');
            const sortOrderBtn = document.getElementById('sortOrder');

            if (sortSelect) {
                sortSelect.addEventListener('change', (e) => {
                    const sortBy = e.target.value;
                    this.productsModule.setSorting(sortBy, this.productsModule.sortOrder);
                });
            }

            if (sortOrderBtn) {
                sortOrderBtn.addEventListener('click', () => {
                    this.productsModule.toggleSortOrder();
                    sortOrderBtn.textContent = this.productsModule.sortOrder === 'asc' ? '↑' : '↓';
                });
            }
        }
    }

    /**
     * Setup mobile menu
     */
    setupMobileMenu() {
        // Add mobile menu toggle if needed
        if (window.innerWidth <= 768) {
            const nav = document.querySelector('.nav-container');
            if (nav && !document.getElementById('mobileMenuToggle')) {
                const mobileToggle = document.createElement('button');
                mobileToggle.id = 'mobileMenuToggle';
                mobileToggle.className = 'mobile-menu-toggle';
                mobileToggle.innerHTML = '☰';
                mobileToggle.addEventListener('click', () => this.toggleMobileMenu());
                nav.appendChild(mobileToggle);
            }
        }
    }

    /**
     * Toggle mobile menu
     */
    toggleMobileMenu() {
        const navActions = document.querySelector('.nav-actions');
        const mobileToggle = document.getElementById('mobileMenuToggle');
        
        if (navActions) {
            navActions.classList.toggle('mobile-open');
            mobileToggle.innerHTML = navActions.classList.contains('mobile-open') ? '✕' : '☰';
        }
    }

    /**
     * Show notification
     */
    showNotification(message, type = 'info', duration = 3000) {
        // Create notification container if it doesn't exist
        if (!document.getElementById('notificationContainer')) {
            const container = document.createElement('div');
            container.id = 'notificationContainer';
            container.className = 'notification-container';
            document.body.appendChild(container);
        }

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.remove()">✕</button>
        `;

        const container = document.getElementById('notificationContainer');
        container.appendChild(notification);

        // Animate in
        const animation = this.animations.get('notificationSlide');
        notification.animate(animation.keyframes, animation.options);

        // Auto remove
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, duration);
    }

    /**
     * Show order confirmation
     */
    showOrderConfirmation(order) {
        const confirmationHtml = `
            <div class="order-confirmation">
                <h3>🎉 Pedido Confirmado!</h3>
                <p>Código: <strong>${order.orderId}</strong></p>
                <p>Total: <strong>R$ ${order.total.toFixed(2)}</strong></p>
                <p>Entraremos em contato em breve!</p>
                <button class="btn-primary" onclick="this.closest('.order-confirmation').remove()">
                    OK
                </button>
            </div>
        `;

        // Create modal
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = confirmationHtml;
        document.body.appendChild(modal);

        // Auto close after 5 seconds
        setTimeout(() => {
            if (modal.parentElement) {
                modal.remove();
            }
        }, 5000);
    }

    /**
     * Update search info
     */
    updateSearchInfo(query, resultsCount) {
        const searchInfo = document.getElementById('searchInfo');
        if (!searchInfo && query) {
            const infoHtml = `
                <div id="searchInfo" class="search-info">
                    Resultados para "${query}": ${resultsCount} produtos
                </div>
            `;
            const searchBar = document.getElementById('searchBar');
            if (searchBar) {
                searchBar.insertAdjacentHTML('afterend', infoHtml);
            }
        } else if (searchInfo) {
            if (query) {
                searchInfo.textContent = `Resultados para "${query}": ${resultsCount} produtos`;
            } else {
                searchInfo.remove();
            }
        }
    }

    /**
     * Update filter info
     */
    updateFilterInfo(category, resultsCount) {
        const filterInfo = document.getElementById('filterInfo');
        if (!filterInfo && category) {
            const infoHtml = `
                <div id="filterInfo" class="filter-info">
                    ${category}: ${resultsCount} produtos
                </div>
            `;
            const filterBar = document.querySelector('.filter-bar');
            if (filterBar) {
                filterBar.insertAdjacentHTML('afterend', infoHtml);
            }
        } else if (filterInfo) {
            if (category) {
                filterInfo.textContent = `${category}: ${resultsCount} produtos`;
            } else {
                filterInfo.remove();
            }
        }
    }

    /**
     * Clear all filters
     */
    clearFilters() {
        const searchBar = document.getElementById('searchBar');
        if (searchBar) {
            searchBar.value = '';
        }
        
        const clearSearchBtn = document.getElementById('clearSearch');
        if (clearSearchBtn) {
            clearSearchBtn.style.display = 'none';
        }

        // Reset active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.category === 'all') {
                btn.classList.add('active');
            }
        });

        this.productsModule.filterByCategory('all');
        this.productsModule.searchProducts('');
    }

    /**
     * Toggle loading state
     */
    toggleLoading(show) {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.style.display = show ? 'flex' : 'none';
        }
    }

    
    /**
     * Event system
     */
    on(event, callback) {
        if (!this.eventListeners) {
            this.eventListeners = new Map();
        }
        if (!this.eventListeners.has(event)) {
            this.eventListeners.set(event, []);
        }
        this.eventListeners.get(event).push(callback);
    }

    off(event, callback) {
        if (this.eventListeners && this.eventListeners.has(event)) {
            const listeners = this.eventListeners.get(event);
            const index = listeners.indexOf(callback);
            if (index > -1) {
                listeners.splice(index, 1);
            }
        }
    }

    emit(event, data) {
        if (this.eventListeners && this.eventListeners.has(event)) {
            this.eventListeners.get(event).forEach(callback => {
                try {
                    callback(data);
                } catch (error) {
                    console.error(`Error in UI event listener for ${event}:`, error);
                }
            });
        }
    }

    /**
     * Responsive handling
     */
    handleResize() {
        if (window.innerWidth > 768) {
            // Close mobile menu if open
            const navActions = document.querySelector('.nav-actions');
            const mobileToggle = document.getElementById('mobileMenuToggle');
            if (navActions && mobileToggle) {
                navActions.classList.remove('mobile-open');
                mobileToggle.innerHTML = '☰';
            }
        }
    }

    /**
     * Get UI status
     */
    getStatus() {
        return {
            currentView: this.currentView,
            isStockPanelOpen: this.isStockPanelOpen,
            hasAnimations: this.animations.size > 0,
            isMobile: window.innerWidth <= 768
        };
    }
}

// Export for use in other modules
window.UIModule = UIModule;
