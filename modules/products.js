/**
 * Products Module
 * Patas e Copos Adega - Product Management
 */

class ProductsModule {
    constructor() {
        this.products = [];
        this.categories = [];
        this.filteredProducts = [];
        this.currentFilter = null;
        this.searchQuery = '';
        this.sortBy = 'name'; // name, price, stock
        this.sortOrder = 'asc'; // asc, desc
        this.apiService = null;
        this.eventListeners = new Map();
    }

    /**
     * Initialize products module
     */
    async initialize(apiService) {
        console.log('🚀 ProductsModule initialize called');
        this.apiService = apiService;
        console.log('📦 About to call loadProducts...');
        await this.loadProducts();
        console.log('📦 loadProducts completed');
        this.extractCategories();
        this.emit('products:initialized', { products: this.products });
        console.log('✅ ProductsModule initialized');
    }

    /**
     * Load products from API
     */
    async loadProducts() {
        try {
            this.showLoading(true);
            this.products = await this.apiService.getProducts();
            this.filteredProducts = [...this.products];
            console.log('📢 Emitting products:loaded event with products:', this.products);
            this.emit('products:loaded', { products: this.products });
            this.showLoading(false);
        } catch (error) {
            console.error('Error loading products:', error);
            this.emit('products:error', { error: error.message });
            this.showLoading(false);
        }
    }

    /**
     * Extract unique categories from products
     */
    extractCategories() {
        this.categories = [...new Set(this.products.map(product => product.category))];
        this.categories.sort();
        this.emit('categories:extracted', { categories: this.categories });
    }

    /**
     * Get all products
     */
    getAllProducts() {
        return this.filteredProducts;
    }

    /**
     * Get product by ID
     */
    getProductById(id) {
        return this.products.find(product => product.id === parseInt(id));
    }

    /**
     * Get products by category
     */
    getProductsByCategory(category) {
        return this.products.filter(product => 
            product.category.toLowerCase() === category.toLowerCase()
        );
    }

    /**
     * Search products
     */
    searchProducts(query) {
        this.searchQuery = query.toLowerCase().trim();
        this.applyFilters();
        this.emit('products:searched', { query: this.searchQuery, results: this.filteredProducts });
    }

    /**
     * Filter by category
     */
    filterByCategory(category) {
        this.currentFilter = category === 'all' ? null : category;
        this.applyFilters();
        this.emit('products:filtered', { category: this.currentFilter, results: this.filteredProducts });
    }

    /**
     * Apply all filters and search
     */
    applyFilters() {
        this.filteredProducts = this.products.filter(product => {
            // Apply category filter
            if (this.currentFilter && product.category.toLowerCase() !== this.currentFilter.toLowerCase()) {
                return false;
            }
            
            // Apply search filter
            if (this.searchQuery) {
                const searchableText = `${product.name} ${product.category} ${product.description}`.toLowerCase();
                if (!searchableText.includes(this.searchQuery)) {
                    return false;
                }
            }
            
            return true;
        });
        
        // Apply sorting
        this.sortProducts();
    }

    /**
     * Sort products
     */
    sortProducts() {
        this.filteredProducts.sort((a, b) => {
            let aValue, bValue;
            
            switch (this.sortBy) {
                case 'price':
                    aValue = a.price;
                    bValue = b.price;
                    break;
                case 'name':
                default:
                    aValue = a.name.toLowerCase();
                    bValue = b.name.toLowerCase();
                    break;
            }
            
            if (aValue < bValue) {
                return this.sortOrder === 'asc' ? -1 : 1;
            }
            if (aValue > bValue) {
                return this.sortOrder === 'asc' ? 1 : -1;
            }
            return 0;
        });
        
        this.emit('products:sorted', { sortBy: this.sortBy, sortOrder: this.sortOrder, results: this.filteredProducts });
    }

    /**
     * Set sorting criteria
     */
    setSorting(sortBy, sortOrder = 'asc') {
        this.sortBy = sortBy;
        this.sortOrder = sortOrder;
        this.sortProducts();
    }

    /**
     * Toggle sort order
     */
    toggleSortOrder() {
        this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
        this.sortProducts();
        this.emit('products:sort-toggled', { sortOrder: this.sortOrder });
    }

    /**
     * Get product stock status
     */
    getStockStatus(stock) {
        if (stock === 0) return 'out';
        if (stock <= 5) return 'low';
        if (stock <= 15) return 'medium';
        return 'high';
    }

    /**
     * Get stock status text and color
     */
    getStockStatusInfo(stock) {
        const status = this.getStockStatus(stock);
        
        switch (status) {
            case 'out':
                return { text: 'Esgotado', class: 'stock-out', color: '#ff6b6b' };
            case 'low':
                return { text: 'Baixo', class: 'stock-low', color: '#feca57' };
            case 'medium':
                return { text: 'Médio', class: 'stock-medium', color: '#48dbfb' };
            case 'high':
                return { text: 'Alto', class: 'stock-high', color: '#1dd1a1' };
            default:
                return { text: 'Desconhecido', class: 'stock-unknown', color: '#808080' };
        }
    }

    /**
     * Check if product is available
     */
    isProductAvailable(productId, quantity = 1) {
        const product = this.getProductById(productId);
        return product && product.stock >= quantity;
    }

    /**
     * Get featured products (high stock or specific criteria)
     */
    getFeaturedProducts(limit = 6) {
        return this.products
            .filter(product => this.getStockStatus(product.stock) === 'high')
            .slice(0, limit);
    }

    /**
     * Get products on sale (mock implementation)
     */
    getProductsOnSale() {
        // In a real implementation, this would come from the API
        return this.products.filter(product => product.price < 50);
    }

    /**
     * Get product statistics
     */
    getProductStats() {
        const totalProducts = this.products.length;
        const totalStock = this.products.reduce((sum, product) => sum + product.stock, 0);
        const outOfStock = this.products.filter(product => product.stock === 0).length;
        const lowStock = this.products.filter(product => product.stock > 0 && product.stock <= 5).length;
        
        const categoryStats = {};
        this.products.forEach(product => {
            if (!categoryStats[product.category]) {
                categoryStats[product.category] = { count: 0, stock: 0 };
            }
            categoryStats[product.category].count++;
            categoryStats[product.category].stock += product.stock;
        });
        
        return {
            totalProducts,
            totalStock,
            outOfStock,
            lowStock,
            categories: categoryStats
        };
    }

    /**
     * Refresh products data
     */
    async refreshProducts() {
        await this.loadProducts();
        this.extractCategories();
        this.emit('products:refreshed', { products: this.products });
    }

    /**
     * Update product stock (after order)
     */
    async updateProductStock(productId, quantity) {
        try {
            await this.apiService.updateStock(productId, quantity);
            
            // Update local data
            const product = this.getProductById(productId);
            if (product) {
                product.stock = Math.max(0, product.stock - quantity);
                this.emit('product:stock-updated', { productId, newStock: product.stock });
            }
            
            return true;
        } catch (error) {
            console.error('Error updating product stock:', error);
            this.emit('product:stock-update-error', { productId, error: error.message });
            return false;
        }
    }

    /**
     * Get product recommendations based on current product
     */
    getRecommendations(productId, limit = 4) {
        const currentProduct = this.getProductById(productId);
        if (!currentProduct) return [];
        
        return this.products
            .filter(product => 
                product.id !== productId && 
                product.category === currentProduct.category &&
                product.stock > 0
            )
            .slice(0, limit);
    }

    /**
     * Get price range statistics
     */
    getPriceRangeStats() {
        if (this.products.length === 0) return null;
        
        const prices = this.products.map(product => product.price);
        const minPrice = Math.min(...prices);
        const maxPrice = Math.max(...prices);
        const avgPrice = prices.reduce((sum, price) => sum + price, 0) / prices.length;
        
        return {
            min: minPrice,
            max: maxPrice,
            average: avgPrice,
            ranges: [
                { name: 'Até R$ 30', min: 0, max: 30, count: prices.filter(p => p <= 30).length },
                { name: 'R$ 30 - R$ 80', min: 30, max: 80, count: prices.filter(p => p > 30 && p <= 80).length },
                { name: 'R$ 80 - R$ 150', min: 80, max: 150, count: prices.filter(p => p > 80 && p <= 150).length },
                { name: 'Acima de R$ 150', min: 150, max: Infinity, count: prices.filter(p => p > 150).length }
            ]
        };
    }

    /**
     * Show/hide loading state
     */
    showLoading(show) {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.style.display = show ? 'flex' : 'none';
        }
        this.emit('products:loading', { loading: show });
    }

    /**
     * Event system
     */
    on(event, callback) {
        if (!this.eventListeners.has(event)) {
            this.eventListeners.set(event, []);
        }
        this.eventListeners.get(event).push(callback);
    }

    off(event, callback) {
        if (this.eventListeners.has(event)) {
            const listeners = this.eventListeners.get(event);
            const index = listeners.indexOf(callback);
            if (index > -1) {
                listeners.splice(index, 1);
            }
        }
    }

    emit(event, data) {
        if (this.eventListeners.has(event)) {
            this.eventListeners.get(event).forEach(callback => {
                try {
                    callback(data);
                } catch (error) {
                    console.error(`Error in event listener for ${event}:`, error);
                }
            });
        }
    }

    /**
     * Export products data (for admin purposes)
     */
    exportProductsData() {
        const dataStr = JSON.stringify(this.products, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `products_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        URL.revokeObjectURL(url);
        this.emit('products:exported', { products: this.products.length });
    }

    /**
     * Validate product data
     */
    validateProduct(product) {
        const required = ['id', 'name', 'price', 'stock'];
        const missing = required.filter(field => !product[field]);
        
        if (missing.length > 0) {
            throw new Error(`Missing required fields: ${missing.join(', ')}`);
        }
        
        if (product.price < 0) {
            throw new Error('Price cannot be negative');
        }
        
        if (product.stock < 0) {
            throw new Error('Stock cannot be negative');
        }
        
        return true;
    }

    /**
     * Get module status
     */
    getStatus() {
        return {
            totalProducts: this.products.length,
            categories: this.categories.length,
            currentFilter: this.currentFilter,
            searchQuery: this.searchQuery,
            sortBy: this.sortBy,
            sortOrder: this.sortOrder,
            filteredCount: this.filteredProducts.length,
            apiConnected: !!this.apiService
        };
    }
}

// Export for use in other modules
window.ProductsModule = ProductsModule;
