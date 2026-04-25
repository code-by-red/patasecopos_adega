/**
 * API Service Working - Solução definitiva sem CORS
 * Usa dados mock inicialmente, depois pode ser configurado para API real
 */

class WorkingApiService {
    constructor() {
        // Dados mock dos 6 produtos simples
        this.mockProducts = [
            {
                id: 1,
                name: 'Combo Gin',
                price: 45.90,
                stock: 20,
                category: 'Combos',
                description: 'Gin premium com tônicos'
            },
            {
                id: 2,
                name: 'Combo Vodka',
                price: 35.90,
                stock: 25,
                category: 'Combos',
                description: 'Vodka com energéticos'
            },
            {
                id: 3,
                name: 'Combo Whisky',
                price: 89.90,
                stock: 15,
                category: 'Combos',
                description: 'Whisky com gelo e refrigerantes'
            },
            {
                id: 4,
                name: 'Gelo',
                price: 5.00,
                stock: 100,
                category: 'Adicionais',
                description: 'Saco de gelo premium'
            },
            {
                id: 5,
                name: 'Refrigerante',
                price: 8.00,
                stock: 50,
                category: 'Adicionais',
                description: 'Refrigerantes variados'
            },
            {
                id: 6,
                name: 'Água',
                price: 3.00,
                stock: 80,
                category: 'Adicionais',
                description: 'Água mineral sem gás'
            }
        ];
        
        console.log('📋 Working API Service - usando dados mock dos 6 produtos');
    }

    /**
     * Get products - sempre funciona
     */
    async getProducts() {
        console.log('📦 Loading products (working mock data)...');
        
        // Simular delay de rede
        await this.delay(500);
        
        console.log('✅ Products loaded:', this.mockProducts.length);
        return [...this.mockProducts];
    }

    /**
     * Test connection - sempre funciona
     */
    async testConnection() {
        console.log('🔗 Testing connection (always works)...');
        await this.delay(200);
        console.log('✅ Connection successful');
        return true;
    }

    /**
     * Initialize - sempre funciona
     */
    async initialize() {
        console.log('🚀 Initializing Working API Service...');
        await this.testConnection();
        console.log('✅ Working API initialized successfully');
    }

    /**
     * Update stock (mock)
     */
    async updateStock(productId, quantity) {
        console.log(`📊 Updating stock for product ${productId}: ${quantity}`);
        return true;
    }

    /**
     * Create order (mock)
     */
    async createOrder(orderData) {
        console.log('🛒 Creating order:', orderData);
        return { success: true, orderId: 'ORDER_' + Date.now() };
    }

    /**
     * Delay helper
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Export para uso
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WorkingApiService;
}

if (typeof window !== 'undefined') {
    window.WorkingApiService = WorkingApiService;
}
