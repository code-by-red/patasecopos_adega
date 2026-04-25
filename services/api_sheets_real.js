/**
 * API Service Google Sheets Real - Solução sem CORS
 * Usa abordagem alternativa para conectar com Google Sheets
 */

class SheetsApiService {
    constructor() {
        // Configuração
        this.spreadsheetId = '1OeL-dWEGQvntk9tkjyR3t_dkmvK_RSODrq_N9GnCT0Q';
        
        // Usar Google Sheets API pública via script tag (JSONP)
        this.apiUrl = `https://docs.google.com/spreadsheets/d/${this.spreadsheetId}/gviz/tq?tqx=out:json&sheet=PRODUTOS`;
        
        console.log('📋 Sheets API Service - usando JSONP approach');
    }

    /**
     * Get products using JSONP approach
     */
    async getProducts() {
        console.log('📦 Loading products from Google Sheets via JSONP...');
        
        return new Promise((resolve, reject) => {
            // Criar callback function global
            const callbackName = 'googleSheetsCallback_' + Date.now();
            
            window[callbackName] = (data) => {
                console.log('📊 Raw data from sheets:', data);
                
                try {
                    // Limpar callback
                    delete window[callbackName];
                    document.head.removeChild(script);
                    
                    // Parsear dados
                    const products = this.parseGoogleSheetsData(data);
                    console.log('✅ Products loaded:', products.length);
                    resolve(products);
                } catch (error) {
                    console.error('❌ Error parsing data:', error);
                    reject(error);
                }
            };
            
            // Criar script tag para JSONP
            const script = document.createElement('script');
            script.src = `${this.apiUrl}&tq=select%20A%2CC%2CD&callback=${callbackName}`;
            script.onerror = () => {
                delete window[callbackName];
                document.head.removeChild(script);
                reject(new Error('Failed to load Google Sheets data'));
            };
            
            // Timeout
            setTimeout(() => {
                if (window[callbackName]) {
                    delete window[callbackName];
                    document.head.removeChild(script);
                    reject(new Error('Request timeout'));
                }
            }, 10000);
            
            document.head.appendChild(script);
        });
    }

    /**
     * Parse Google Sheets JSONP data
     */
    parseGoogleSheetsData(data) {
        if (!data || !data.table || !data.table.rows) {
            console.log('⚠️ No data found in sheets');
            return [];
        }
        
        const rows = data.table.rows;
        const products = [];
        
        // Pular header row (primeira linha)
        for (let i = 1; i < rows.length; i++) {
            const row = rows[i];
            if (row.c && row.c.length >= 3) {
                const product = {
                    id: i,
                    name: row.c[0].v || 'Product ' + i,
                    price: parseFloat(row.c[1].v) || 0,
                    stock: parseInt(row.c[2].v) || 0,
                    category: 'Combos',
                    description: `${row.c[0].v || 'Product'} - R$ ${row.c[1].v || '0'}`
                };
                
                products.push(product);
                console.log(`📦 Product ${i}:`, product);
            }
        }
        
        return products;
    }

    /**
     * Test connection
     */
    async testConnection() {
        console.log('🔗 Testing Google Sheets connection...');
        
        try {
            await this.getProducts();
            console.log('✅ Google Sheets connection successful');
            return true;
        } catch (error) {
            console.error('❌ Google Sheets connection failed:', error.message);
            throw error;
        }
    }

    /**
     * Update stock (simulação - não funciona sem backend)
     */
    async updateStock(productId, quantity) {
        console.log(`📊 Stock update simulated for product ${productId}: ${quantity}`);
        // Em ambiente real, precisaria de backend para isso
        return { success: true, message: 'Stock update simulated' };
    }

    /**
     * Create order (simulação - não funciona sem backend)
     */
    async createOrder(orderData) {
        console.log('🛒 Order creation simulated:', orderData);
        // Em ambiente real, precisaria de backend para isso
        return { success: true, orderId: 'ORDER_' + Date.now(), message: 'Order created (simulated)' };
    }

    /**
     * Initialize service
     */
    async initialize() {
        try {
            await this.testConnection();
            console.log('✅ Sheets API initialized successfully');
        } catch (error) {
            console.warn('⚠️ Sheets API initialization failed:', error.message);
            throw error;
        }
    }
}

// Export para uso
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SheetsApiService;
}

if (typeof window !== 'undefined') {
    window.SheetsApiService = SheetsApiService;
}
