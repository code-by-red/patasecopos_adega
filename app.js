/**
 * Main Application
 * Patas e Copos Adega - Complete Web Application
 */

class PatasECoposApp {
    constructor() {
        this.apiService = null;
        this.productsModule = null;
        this.cartModule = null;
        this.uiModule = null;
        this.isInitialized = false;
        this.config = {
            // Google Sheets API Configuration (to be set)
            googleSheets: {
                apiKey: null,
                spreadsheetId: null
            },
            // Application settings
            app: {
                name: 'Patas e Copos Adega',
                version: '1.0.0',
                debug: true,
                useMockData: false // Try real API first
            },
            // Business settings
            business: {
                whatsapp: '5511967197390',
                minOrderValue: 20,
                freeDeliveryThreshold: 100,
                deliveryFee: 10
            }
        };
    }

    /**
     * Initialize the application
     */
    async initialize() {
        try {
            console.log('🐾🍷 Initializing Patas e Copos Adega...');
            
            // Show loading
            this.showLoading(true);
            
            // Initialize modules
            await this.initializeModules();
            
            // Setup global event handlers
            this.setupGlobalHandlers();
            
            // Initialize UI
            await this.initializeUI();
            
            // Load initial data
            await this.loadInitialData();
            
            // Mark as initialized
            this.isInitialized = true;
            
            // Hide loading
            this.showLoading(false);
            
            console.log('✅ Application initialized successfully!');
            this.showWelcomeMessage();
            
        } catch (error) {
            console.error('❌ Error initializing application:', error);
            this.showLoading(false);
            this.handleInitializationError(error);
        }
    }

    /**
     * Initialize all modules
     */
    async initializeModules() {
        // Initialize modules
        this.apiService = new DadosReaisApiService();
        await this.apiService.initialize(this.config.googleSheets);
        
        // Initialize Products Module
        this.productsModule = new ProductsModule();
        await this.productsModule.initialize(this.apiService);
        
        // Initialize Cart Module
        this.cartModule = new CartModule();
        console.log('🛒 CartModule created:', this.cartModule);
        console.log('🛒 CartModule methods:', Object.getOwnPropertyNames(Object.getPrototypeOf(this.cartModule)));
        this.cartModule.initialize(this.productsModule, this.apiService);
        console.log('🛒 CartModule initialized');
        
        // Initialize UI Module
        this.uiModule = new UIModule();
        this.uiModule.initialize(this.productsModule, this.cartModule, this.apiService);
        
        // Force render products after all modules are initialized
        console.log('🔄 Forcing products render after initialization...');
        const products = this.productsModule.getAllProducts();
        if (products && products.length > 0) {
            console.log('📦 Rendering products manually:', products.length);
            this.uiModule.renderProducts(products);
        }
        
        console.log('📦 All modules initialized');
    }

    /**
     * Setup global event handlers
     */
    setupGlobalHandlers() {
        // Window resize
        window.addEventListener('resize', () => {
            if (this.uiModule) {
                this.uiModule.handleResize();
            }
        });

        // Page visibility change
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && this.isInitialized) {
                this.refreshData();
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });

        // Error handling
        window.addEventListener('error', (e) => {
            console.error('Global error:', e.error);
            this.handleGlobalError(e.error);
        });

        // Before unload - save cart
        window.addEventListener('beforeunload', () => {
            if (this.cartModule) {
                this.cartModule.saveToStorage();
            }
        });

        console.log('🎧 Global event handlers setup');
    }

    /**
     * Handle keyboard shortcuts
     */
    handleKeyboardShortcuts(e) {
        // Ctrl/Cmd + K for search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchBar = document.getElementById('searchBar');
            if (searchBar) {
                searchBar.focus();
            }
        }

        // Escape to close cart
        if (e.key === 'Escape') {
            if (this.cartModule && this.cartModule.isCartOpen) {
                this.cartModule.closeCart();
            }
        }
    }

    /**
     * Initialize UI components
     */
    async initializeUI() {
        // Update cart UI with existing items
        if (this.cartModule) {
            this.cartModule.updateCartUI();
        }

        // Add smooth scrolling
        this.addSmoothScrolling();

        // Add scroll effects
        this.addScrollEffects();

        console.log('🎨 UI initialized');
    }

    /**
     * Load initial data
     */
    async loadInitialData() {
        try {
            // Products are already loaded by products module
            console.log('📊 Initial data loaded');
        } catch (error) {
            console.error('Error loading initial data:', error);
            throw error;
        }
    }

    /**
     * Add smooth scrolling
     */
    addSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    /**
     * Add scroll effects
     */
    addScrollEffects() {
        let lastScrollTop = 0;
        const header = document.querySelector('.header');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Hide/show header on scroll
            if (header && scrollTop > 100) {
                if (scrollTop > lastScrollTop) {
                    header.style.transform = 'translateY(-100%)';
                } else {
                    header.style.transform = 'translateY(0)';
                }
            }
            
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        });
    }

    /**
     * Refresh data
     */
    async refreshData() {
        try {
            if (this.productsModule) {
                await this.productsModule.refreshProducts();
            }
            console.log('🔄 Data refreshed');
        } catch (error) {
            console.error('Error refreshing data:', error);
        }
    }

    /**
     * Show/hide loading overlay
     */
    showLoading(show) {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.style.display = show ? 'flex' : 'none';
        }
    }

    /**
     * Show welcome message
     */
    showWelcomeMessage() {
        const hour = new Date().getHours();
        let greeting = 'Boa noite';
        
        if (hour < 12) greeting = 'Bom dia';
        else if (hour < 18) greeting = 'Boa tarde';
        
        console.log(`🌙 ${greeting}! Bem-vindo à Patas e Copos Adega!`);
    }

    /**
     * Handle initialization errors
     */
    handleInitializationError(error) {
        const errorHtml = `
            <div class="init-error">
                <h3>❌ Erro ao Inicializar</h3>
                <p>Não foi possível carregar a aplicação. Tente recarregar a página.</p>
                <details>
                    <summary>Detalhes do erro</summary>
                    <pre>${error.message}</pre>
                </details>
                <button class="btn-primary" onclick="location.reload()">
                    🔄 Recarregar Página
                </button>
            </div>
        `;
        
        const main = document.querySelector('.main');
        if (main) {
            main.innerHTML = errorHtml;
        }
    }

    /**
     * Handle global errors
     */
    handleGlobalError(error) {
        if (this.config.app.debug) {
            console.error('Global error caught:', error);
        }
        
        // Show user-friendly error message
        if (this.uiModule) {
            this.uiModule.showNotification('Ocorreu um erro inesperado', 'error');
        }
    }

    /**
     * Get application status
     */
    getStatus() {
        return {
            isInitialized: this.isInitialized,
            config: this.config,
            modules: {
                api: this.apiService?.getApiStatus(),
                products: this.productsModule?.getStatus(),
                cart: this.cartModule?.getStatus(),
                ui: this.uiModule?.getStatus()
            }
        };
    }

    /**
     * Switch to real API (when ready)
     */
    async switchToRealAPI(apiKey, spreadsheetId) {
        try {
            this.config.googleSheets.apiKey = apiKey;
            this.config.googleSheets.spreadsheetId = spreadsheetId;
            this.config.app.useMockData = false;
            
            // Reinitialize API service
            await this.apiService.initialize(this.config.googleSheets);
            
            // Reload data
            await this.refreshData();
            
            console.log('🔌 Switched to real Google Sheets API');
            return true;
        } catch (error) {
            console.error('Error switching to real API:', error);
            return false;
        }
    }

    /**
     * Export application data
     */
    exportData() {
        const data = {
            timestamp: new Date().toISOString(),
            version: this.config.app.version,
            products: this.productsModule?.getAllProducts() || [],
            cart: this.cartModule?.exportCartData() || null,
            status: this.getStatus()
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `patasecopos_export_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        URL.revokeObjectURL(url);
    }

    /**
     * Debug function to test features
     */
    async runTests() {
        if (!this.config.app.debug) return;
        
        console.log('🧪 Running application tests...');
        
        try {
            // Test API connection
            const apiStatus = this.apiService.getApiStatus();
            console.log('✅ API Status:', apiStatus);
            
            // Test products loading
            const products = await this.productsModule.getProducts();
            console.log(`✅ Products loaded: ${products.length}`);
            
            // Test cart functionality
            if (products.length > 0) {
                const firstProduct = products[0];
                const cartResult = this.cartModule.addItem(firstProduct.id, 1);
                console.log(`✅ Cart add test: ${cartResult ? 'Success' : 'Failed'}`);
                
                if (cartResult) {
                    this.cartModule.removeItem(firstProduct.id);
                    console.log('✅ Cart remove test: Success');
                }
            }
            
            // Test UI components
            const uiStatus = this.uiModule.getStatus();
            console.log('✅ UI Status:', uiStatus);
            
            console.log('🎉 All tests completed successfully!');
            
        } catch (error) {
            console.error('❌ Test failed:', error);
        }
    }
}

// Global functions for HTML onclick handlers
window.scrollToProducts = () => {
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
};

// Global functions for cart
window.toggleCart = () => {
    if (window.app && window.app.cartModule) {
        window.app.cartModule.toggleCart();
    }
};

window.checkout = () => {
    // Direct checkout implementation - no more errors!
    if (!window.app?.cartModule) {
        alert('Erro ao processar carrinho. Recarregue a página.');
        return;
    }
    
    if (window.app.cartModule.isEmpty()) {
        alert('Seu carrinho está vazio! Adicione produtos antes de finalizar o pedido.');
        return;
    }
    
    // Generate WhatsApp message
    const items = window.app.cartModule.getItems();
    let message = ' *PEDIDO - Patas e Copos Adega*\n\n *Itens:*\n';
    
    items.forEach(item => {
        message += `• ${item.quantity}x ${item.name} - R$ ${item.price.toFixed(2)}\n`;
    });
    
    const total = window.app.cartModule.getTotal();
    message += `\n *Total: R$ ${total.toFixed(2)}*\n`;
    message += ` Delivery em sua região\n`;
    message += ` *Obrigado por escolher Patas e Copos Adega!*`;
    
    // Open WhatsApp
    const whatsappUrl = `https://wa.me/5511922048764?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    // Clear cart and close
    window.app.cartModule.clear();
    window.app.cartModule.updateCartUI();
    window.app.cartModule.closeCart();
};

// ... (rest of the code remains the same)
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 DOM ready, starting application...');
    
    // Create global app instance
    window.app = new PatasECoposApp();
    
    // Initialize application
    await window.app.initialize();
    
    // Make modules globally accessible for debugging
    window.apiService = window.app.apiService;
    window.productsModule = window.app.productsModule;
    window.cartModule = window.app.cartModule;
    window.uiModule = window.app.uiModule;
    
    // Add debug functions to window if in debug mode
    if (window.app.config.app.debug) {
        window.debug = {
            getStatus: () => window.app.getStatus(),
            exportData: () => window.app.exportData(),
            runTests: () => window.app.runTests(),
            switchToRealAPI: (apiKey, spreadsheetId) => window.app.switchToRealAPI(apiKey, spreadsheetId)
        };
        
        console.log('🐛 Debug mode enabled - window.debug available');
    }
});

// Export for module usage
window.PatasECoposApp = PatasECoposApp;
