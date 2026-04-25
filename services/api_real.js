/**
 * API Service Real - Conecta ao Google Sheets via proxy
 * Funciona com API real do Google Sheets
 */

class RealApiService {
    constructor() {
        // Configuração do proxy
        this.proxyUrl = 'http://localhost:3001';
        this.spreadsheetId = '1OeL-dWEGQvntk9tkjyR3t_dkmvK_RSODrq_N9GnCT0Q';
        
        console.log('📋 Real API Service - conectando via proxy');
    }

    /**
     * Get products from Google Sheets API via proxy
     */
    async getProducts() {
        console.log('📦 Loading products from Google Sheets API via proxy...');
        
        try {
            const url = `${this.proxyUrl}/api/sheets/values/PRODUTOS!A:C`;
            console.log('🔗 Fetching from:', url);
            
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Failed to fetch products: ${response.status} - ${response.statusText}`);
            }
            
            const data = await response.json();
            console.log('📊 Raw data from sheets:', data);
            
            const products = this.parseProductsData(data.values);
            console.log('✅ Products loaded:', products.length);
            
            return products;
            
        } catch (error) {
            console.error('❌ Error fetching products:', error);
            throw error;
        }
    }

    /**
     * Parse products data from Google Sheets format
     */
    parseProductsData(values) {
        if (!values || values.length < 2) {
            console.log('⚠️ No data found in sheets or only header row');
            return [];
        }
        
        console.log('📋 Parsing data from sheets:', values);
        const headers = values[0];
        console.log('📊 Headers found:', headers);
        
        const products = [];
        
        for (let i = 1; i < values.length; i++) {
            const row = values[i];
            
            if (row.length >= 3) {
                const product = {
                    id: i,
                    name: row[0] || 'Product ' + i,
                    price: parseFloat(row[1]) || 0,
                    stock: parseInt(row[2]) || 0,
                    category: 'Combos',
                    description: `${row[0] || 'Product'} - R$ ${row[1] || '0'}`
                };
                
                products.push(product);
                console.log(`📦 Product ${i}:`, product);
            }
        }
        
        return products;
    }

    /**
     * Test connection via proxy
     */
    async testConnection() {
        console.log('🔗 Testing connection via proxy...');
        
        try {
            const url = `${this.proxyUrl}/api/sheets/values/PRODUTOS!A1:C1`;
            console.log('🔗 Testing URL:', url);
            
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`API connection failed: ${response.status} - ${response.statusText}`);
            }
            
            console.log('✅ Google Sheets API connection established via proxy');
            return true;
        } catch (error) {
            console.error('❌ API connection failed:', error.message);
            throw error;
        }
    }

    /**
     * Update stock via proxy
     */
    async updateStock(productId, quantity) {
        console.log(`📊 Updating stock for product ${productId}: ${quantity}`);
        
        try {
            const url = `${this.proxyUrl}/api/sheets/values/ESTOQUE`;
            const body = JSON.stringify({
                range: `ESTOQUE!A${productId + 1}:D${productId + 1}`,
                values: [[productId, `Product ${productId}`, quantity, new Date().toLocaleString('pt-BR')]]
            });
            
            const response = await fetch(url, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: body
            });
            
            if (!response.ok) {
                throw new Error(`Failed to update stock: ${response.status}`);
            }
            
            console.log('✅ Stock updated successfully');
            return true;
        } catch (error) {
            console.error('❌ Error updating stock:', error);
            throw error;
        }
    }

    /**
     * Create order via proxy
     */
    async createOrder(orderData) {
        console.log('🛒 Creating order:', orderData);
        
        try {
            const url = `${this.proxyUrl}/api/sheets/values/PEDIDOS!A:F:append`;
            const body = JSON.stringify({
                values: [[
                    `ORDER_${Date.now()}`,
                    new Date().toLocaleString('pt-BR'),
                    orderData.customer || 'Cliente',
                    orderData.phone || '',
                    orderData.total || 0,
                    'pendente'
                ]]
            });
            
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: body
            });
            
            if (!response.ok) {
                throw new Error(`Failed to create order: ${response.status}`);
            }
            
            const result = await response.json();
            console.log('✅ Order created successfully');
            return { success: true, orderId: `ORDER_${Date.now()}`, data: result };
        } catch (error) {
            console.error('❌ Error creating order:', error);
            throw error;
        }
    }

    /**
     * Initialize service
     */
    async initialize() {
        try {
            await this.testConnection();
            console.log('✅ Real API initialized successfully via proxy');
        } catch (error) {
            console.warn('⚠️ Real API initialization failed:', error.message);
            throw error;
        }
    }
}

// Export para uso
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RealApiService;
}

if (typeof window !== 'undefined') {
    window.RealApiService = RealApiService;
}
