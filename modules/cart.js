/**
 * Cart Module
 * Patas e Copos Adega - Shopping Cart Management
 */

class CartModule {
    constructor() {
        this.items = [];
        this.productsModule = null;
        this.apiService = null;
        this.eventListeners = new Map();
        this.isCartOpen = false;
        this.orderInProgress = false;
        
        // Cart persistence
        this.storageKey = 'patasecopos_cart';
        this.loadFromStorage();
    }

    /**
     * Initialize cart module
     */
    initialize(productsModule, apiService) {
        this.productsModule = productsModule;
        this.apiService = apiService;
        
        // Listen to product events
        if (this.productsModule) {
            this.productsModule.on('product:stock-updated', (data) => {
                this.handleStockUpdate(data.productId, data.newStock);
            });
        }
        
        this.emit('cart:initialized', { items: this.items });
    }

    /**
     * Add item to cart
     */
    addItem(productId, quantity = 1) {
        const product = this.productsModule?.getProductById(productId);
        if (!product) {
            this.emit('cart:error', { message: 'Produto não encontrado' });
            return false;
        }

        // Check stock availability (silent validation)
        if (!this.productsModule?.isProductAvailable(productId, quantity)) {
            this.emit('cart:error', { message: 'Produto indisponível no momento' });
            return false;
        }

        const existingItem = this.items.find(item => item.productId === productId);
        
        if (existingItem) {
            const newQuantity = existingItem.quantity + quantity;
            
            // Check stock again for total quantity
            if (!this.productsModule?.isProductAvailable(productId, newQuantity)) {
                this.emit('cart:error', { message: 'Quantidade indisponível para este produto' });
                return false;
            }
            
            existingItem.quantity = newQuantity;
            existingItem.total = existingItem.price * newQuantity;
        } else {
            const cartItem = {
                productId: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity,
                total: product.price * quantity,
                image: product.image || '🍷',
                category: product.category
            };
            
            this.items.push(cartItem);
        }
        
        this.saveToStorage();
        this.emit('cart:item-added', { productId, quantity, cart: this.items });
        this.updateCartUI();
        
        return true;
    }

    /**
     * Remove item from cart
     */
    removeItem(productId) {
        const index = this.items.findIndex(item => item.productId === productId);
        if (index > -1) {
            const removedItem = this.items.splice(index, 1)[0];
            this.saveToStorage();
            this.emit('cart:item-removed', { productId, item: removedItem, cart: this.items });
            this.updateCartUI();
            return true;
        }
        return false;
    }

    /**
     * Update item quantity
     */
    updateQuantity(productId, quantity) {
        if (quantity <= 0) {
            return this.removeItem(productId);
        }

        const product = this.productsModule?.getProductById(productId);
        if (!product) {
            this.emit('cart:error', { message: 'Produto não encontrado' });
            return false;
        }

        // Check stock availability (silent validation)
        if (!this.productsModule?.isProductAvailable(productId, quantity)) {
            this.emit('cart:error', { message: 'Produto indisponível' });
            return false;
        }

        const item = this.items.find(item => item.productId === productId);
        if (item) {
            item.quantity = quantity;
            item.total = item.price * quantity;
            this.saveToStorage();
            this.emit('cart:quantity-updated', { productId, quantity, cart: this.items });
            this.updateCartUI();
            return true;
        }

        return false;
    }

    /**
     * Increase item quantity by 1
     */
    increaseQuantity(productId) {
        const item = this.items.find(item => item.productId === productId);
        if (item) {
            return this.updateQuantity(productId, item.quantity + 1);
        }
        return false;
    }

    /**
     * Decrease item quantity by 1
     */
    decreaseQuantity(productId) {
        const item = this.items.find(item => item.productId === productId);
        if (item) {
            return this.updateQuantity(productId, item.quantity - 1);
        }
        return false;
    }

    /**
     * Clear cart
     */
    clearCart() {
        const clearedItems = [...this.items];
        this.items = [];
        this.saveToStorage();
        this.emit('cart:cleared', { clearedItems });
        this.updateCartUI();
    }

    /**
     * Get cart total
     */
    getTotal() {
        return this.items.reduce((total, item) => total + item.total, 0);
    }

    /**
     * Get total items count
     */
    getItemsCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    /**
     * Get cart items
     */
    getItems() {
        return [...this.items];
    }

    /**
     * Check if cart is empty
     */
    isEmpty() {
        return this.items.length === 0;
    }

    /**
     * Get item by product ID
     */
    getItem(productId) {
        return this.items.find(item => item.productId === productId);
    }

    /**
     * Check if product is in cart
     */
    hasItem(productId) {
        return this.items.some(item => item.productId === productId);
    }

    /**
     * Get cart summary for checkout
     */
    getCartSummary() {
        const subtotal = this.getTotal();
        const deliveryFee = subtotal > 100 ? 0 : 10; // Free delivery above R$100
        const total = subtotal + deliveryFee;
        
        return {
            items: this.getItems(),
            itemsCount: this.getItemsCount(),
            subtotal,
            deliveryFee,
            total,
            hasFreeDelivery: deliveryFee === 0
        };
    }

    /**
     * Validate cart before checkout
     */
    validateCart() {
        const issues = [];
        
        if (this.isEmpty()) {
            issues.push('Carrinho vazio');
            return { valid: false, issues };
        }

        // Check stock availability for all items (silent validation)
        for (const item of this.items) {
            if (!this.productsModule?.isProductAvailable(item.productId, item.quantity)) {
                const product = this.productsModule?.getProductById(item.productId);
                issues.push(`Produto indisponível: ${product?.name || item.name}`);
            }
        }

        // Check minimum order value
        const total = this.getTotal();
        if (total < 20) {
            issues.push('Valor mínimo do pedido: R$ 20,00');
        }

        return {
            valid: issues.length === 0,
            issues
        };
    }

    /**
     * Create order for checkout
     */
    async createOrder(customerInfo = {}) {
        if (this.orderInProgress) {
            throw new Error('Pedido já em andamento');
        }

        const validation = this.validateCart();
        if (!validation.valid) {
            throw new Error(validation.issues.join(', '));
        }

        this.orderInProgress = true;
        this.emit('cart:order-started', {});

        try {
            const summary = this.getCartSummary();
            const orderData = {
                orderId: `ORDER_${Date.now()}`,
                customerName: customerInfo.name || '',
                customerPhone: customerInfo.phone || '',
                customerAddress: customerInfo.address || '',
                items: summary.items,
                subtotal: summary.subtotal,
                deliveryFee: summary.deliveryFee,
                total: summary.total,
                status: 'pending',
                timestamp: new Date().toISOString()
            };

            // Create order in API
            const result = await this.apiService.createOrder(orderData);
            
            // Update stock for all items
            const stockUpdates = summary.items.map(item => ({
                productId: item.productId,
                quantity: item.quantity
            }));
            
            await this.apiService.bulkUpdateStock(stockUpdates);
            
            // Clear cart after successful order
            this.clearCart();
            
            this.emit('cart:order-completed', { order: orderData, result });
            
            return {
                success: true,
                order: orderData,
                result
            };

        } catch (error) {
            this.emit('cart:order-error', { error: error.message });
            throw error;
        } finally {
            this.orderInProgress = false;
        }
    }

    /**
     * Generate WhatsApp message for order
     */
    generateWhatsAppMessage(customerInfo = {}) {
        const summary = this.getCartSummary();
        
        let message = `🐾🍷 *NOVO PEDIDO - Patas e Copos Adega*\n\n`;
        message += `📋 *Código do Pedido:* ${summary.items[0]?.productId ? `ORDER_${Date.now()}` : 'N/A'}\n`;
        message += `📅 *Data:* ${new Date().toLocaleString('pt-BR')}\n\n`;
        
        if (customerInfo.name) {
            message += `👤 *Cliente:* ${customerInfo.name}\n`;
        }
        if (customerInfo.phone) {
            message += `📱 *Telefone:* ${customerInfo.phone}\n`;
        }
        if (customerInfo.address) {
            message += `📍 *Endereço:* ${customerInfo.address}\n`;
        }
        
        message += `\n🛒 *ITENS DO PEDIDO:*\n`;
        message += `─`.repeat(30) + '\n';
        
        summary.items.forEach((item, index) => {
            message += `${index + 1}. *${item.name}*\n`;
            message += `   💰 R$ ${item.price.toFixed(2)} × ${item.quantity} = R$ ${item.total.toFixed(2)}\n\n`;
        });
        
        message += `─`.repeat(30) + '\n';
        message += `💵 *Subtotal:* R$ ${summary.subtotal.toFixed(2)}\n`;
        
        if (summary.deliveryFee > 0) {
            message += `🚚 *Taxa de Entrega:* R$ ${summary.deliveryFee.toFixed(2)}\n`;
        } else {
            message += `🚚 *Taxa de Entrega:* GRÁTIS\n`;
        }
        
        message += `💰 *TOTAL:* R$ ${summary.total.toFixed(2)}\n\n`;
        
        message += `🌙 *Obrigado por escolher Patas e Copos Adega!*`;
        
        return encodeURIComponent(message);
    }

    /**
     * Open WhatsApp with order message
     */
    openWhatsAppCheckout(customerInfo = {}) {
        const message = this.generateWhatsAppMessage(customerInfo);
        const whatsappUrl = `https://wa.me/5511922048764?text=${message}`;
        window.open(whatsappUrl, '_blank');
        
        this.emit('cart:whatsapp-opened', { customerInfo });
    }

    /**
     * Checkout function - opens WhatsApp with order
     */
    checkout() {
        if (this.isEmpty()) {
            alert('Seu carrinho está vazio! Adicione produtos antes de finalizar o pedido.');
            return;
        }

        // Validate cart
        const validation = this.validateCart();
        if (!validation.valid) {
            alert(validation.message);
            return;
        }

        // Open WhatsApp checkout
        this.openWhatsAppCheckout();
        
        // Clear cart after successful checkout
        this.clear();
        this.updateCartUI();
    }

    /**
     * Handle stock updates from products module
     */
    handleStockUpdate(productId, newStock) {
        const item = this.getItem(productId);
        if (item && item.quantity > newStock) {
            // Adjust cart quantity if stock decreased
            if (newStock === 0) {
                this.removeItem(productId);
                this.emit('cart:item-removed-due-to-stock', { productId, newStock });
            } else {
                this.updateQuantity(productId, newStock);
                this.emit('cart:quantity-adjusted-due-to-stock', { productId, newStock });
            }
        }
    }

    /**
     * Toggle cart sidebar
     */
    toggleCart() {
        this.isCartOpen = !this.isCartOpen;
        const cartSidebar = document.getElementById('cartSidebar');
        
        if (cartSidebar) {
            if (this.isCartOpen) {
                cartSidebar.classList.add('active');
                document.body.style.overflow = 'hidden';
            } else {
                cartSidebar.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
        
        this.emit('cart:toggled', { isOpen: this.isCartOpen });
    }

    /**
     * Open cart
     */
    openCart() {
        if (!this.isCartOpen) {
            this.toggleCart();
        }
    }

    /**
     * Close cart
     */
    closeCart() {
        if (this.isCartOpen) {
            this.toggleCart();
        }
    }

    /**
     * Update cart UI
     */
    updateCartUI() {
        // Update cart count
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            const count = this.getItemsCount();
            cartCount.textContent = count;
            cartCount.style.display = count > 0 ? 'inline' : 'none';
        }

        // Update cart total
        const cartTotal = document.getElementById('cartTotal');
        if (cartTotal) {
            cartTotal.textContent = `R$ ${this.getTotal().toFixed(2)}`;
        }

        // Update cart items
        this.renderCartItems();
        
        this.emit('cart:ui-updated', { items: this.items, total: this.getTotal() });
    }

    /**
     * Render cart items
     */
    renderCartItems() {
        const cartItemsContainer = document.getElementById('cartItems');
        if (!cartItemsContainer) return;

        if (this.isEmpty()) {
            cartItemsContainer.innerHTML = `
                <div class="cart-empty">
                    <p>Seu carrinho está vazio</p>
                    <button class="btn-secondary" onclick="window.location.href='#products'">
                        🛍️ Ver Produtos
                    </button>
                </div>
            `;
            return;
        }

        const itemsHtml = this.items.map(item => `
            <div class="cart-item" data-product-id="${item.productId}">
                <div class="cart-item-header">
                    <span class="cart-item-name">${item.name}</span>
                    <span class="cart-item-price">R$ ${item.price.toFixed(2)}</span>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="cartModule.decreaseQuantity(${item.productId})">−</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="cartModule.increaseQuantity(${item.productId})">+</button>
                    <button class="quantity-btn remove-btn" onclick="cartModule.removeItem(${item.productId})">🗑️</button>
                </div>
                <div class="cart-item-total">
                    Total: R$ ${item.total.toFixed(2)}
                </div>
            </div>
        `).join('');

        cartItemsContainer.innerHTML = itemsHtml;
    }

    /**
     * Save cart to localStorage
     */
    saveToStorage() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.items));
        } catch (error) {
            console.error('Error saving cart to storage:', error);
        }
    }

    /**
     * Load cart from localStorage
     */
    loadFromStorage() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) {
                this.items = JSON.parse(stored);
                this.emit('cart:loaded-from-storage', { items: this.items });
            }
        } catch (error) {
            console.error('Error loading cart from storage:', error);
            this.items = [];
        }
    }

    /**
     * Clear cart from storage
     */
    clearStorage() {
        try {
            localStorage.removeItem(this.storageKey);
        } catch (error) {
            console.error('Error clearing cart storage:', error);
        }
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
                    console.error(`Error in cart event listener for ${event}:`, error);
                }
            });
        }
    }

    /**
     * Get module status
     */
    getStatus() {
        return {
            itemsCount: this.getItemsCount(),
            total: this.getTotal(),
            isEmpty: this.isEmpty(),
            isOpen: this.isCartOpen,
            orderInProgress: this.orderInProgress,
            hasStorage: typeof Storage !== 'undefined'
        };
    }

    /**
     * Export cart data
     */
    exportCartData() {
        const summary = this.getCartSummary();
        return {
            ...summary,
            timestamp: new Date().toISOString(),
            version: '1.0'
        };
    }
}

// Export for use in other modules
window.CartModule = CartModule;
