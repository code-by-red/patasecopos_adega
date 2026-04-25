/**
 * API Service Layer for Google Sheets Integration
 * Patas e Copos Adega - Scalable Architecture
 */

class ApiService {
    constructor() {
        // Google Sheets Configuration
        this.config = {
            // Real spreadsheet configuration
            spreadsheetId: '1OeL-dWEGQvntk9tkjyR3t_dkmvK_RSODrq_N9GnCT0Q',
            sheets: {
                products: 'PRODUTOS',
                orders: 'PEDIDOS',
                stock: 'ESTOQUE'
            },
            // Google Sheets API endpoints
            baseUrl: 'https://sheets.googleapis.com/v4/spreadsheets',
            // API Key - usando acesso público para planilha compartilhada
            apiKey: 'AIzaSyDummyKeyForTesting', // Chave temporária para teste
            // Service account credentials
            serviceAccount: {
                client_email: 'patas-e-copos-adega@patas-e-copos-adega.iam.gserviceaccount.com',
                private_key: '-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCz7BMJTjTqk5OL\nJeF0VKazQrna5LHCwPJyDoQoC9G+AetBNoeM8zBAJkiFd75iAJ/UpAlGMvK9wXNi\nIp3njimvduo6IxoQLptPRwD5GI8XcmcU5JAeGS2T0yMQBgO3f5JDixAfA19NGwHc\nOB/lArpGayN8nDhhk35fZozN771lu4Z1OuxX5JuWxFqMXYC0mtcXVR2swOiUHtEb\nV5SSzrmgmzyXEcix1FgL69+bpji3tKV0kcZ45YcDyoIllmYq0R03kYPKG/O+GW54\niG9356+noHCI4H0TsuEDEZiYNfnZPIuoD/C1+pqocxHiEQl3VrfjD7/+/QiN0HEo\nyVmcixATAgMBAAECggEACP0ALnTTu+xHcKohyzf3Y/kvY7oND1eoRP5op79/aOib\nohRhTS9Q98Nx2AkVX7v8QBk5xWICMmyZoQttrAW0G2nrZaAfSzOo2psHd2o8q8Ux\nVR/d+0LyvfHMTJ6gTOh4nBs0YPhAKI/y1deP8Fbki2QKz8zWHDnMFGQBIMCbS5uv\nMV05tCcEYcRCPSY7t5TW1NYozWCqV4MTFJcJjVzoEA3oOXmAnT9bX46/L+9Ddyww\nJg9oMUVC+CD5kbbB+ry+6S4puOmJXm8AkNpzCN4AzducpF91kUYSJ0Y5U2ctrhEp\ns2klNDfORLGeJeI6D2ey1ycIVKaf7CvzWU11/1MyMQKBgQDhyLkUwR6Zewfn34/U\nVjr9oY/bujknC+aOnu7bu0DTbAVocQzh89kGKTbxE2UTjixjwjrZlKUSe8hxEMoW\nPS08hme2SBA39onARJ61tUa17SreHXqe2/e60riygF9Wy8V7zqTBoWkVnK4Aswuw\n82+0q4KApB9moXnUUV4naChf5wKBgQDMACPFp0s0jxjeyEo+SgBES6A5EdlA+IyB\nEM7UVZBKNz8DlMKWdWwGH9fnSQpNKY8wyazqpjXNZ6QakRj21D/R12SwVij0jJNb\nBJsSy8Y4cvWcbeRjFiMIXuuKKzDJHOGTys8QoqRnc03+TNxgrQzWlMQttVZQ2q1J\nZBnGZRV49QKBgQCwbPICf6zzbSmOTCjNWNwbmAUbQvapxijQROyMElPjYMMRC1Vv\nseVhZQ8jbW5Ly4pwITNvFTGvsb28a8wdeIxCgRvFWaYitKiK7pO9lPq96abXjN1m\nCKgY+dOM17an0e5sgdpH22KLmrR0o3N9P5uH54TAFH7c6UyTVUlnLYJu/QKBgF8E\nTaUZN7kiUYYqqhH7K8ajptwOCS/u1Jqk9oEF3XAD7XDAkCW+SXNMz6YlagvoqI4j\n0Ut14Sdr9458OLF2yMb3WSmc5/SHqXbCXWxSx1+xg965fJ/+RpD2jSTM2ytBLXxG\nAU4RQxwAI7qnmBnbYFht8DYN+Ucto3rEihDTMj4lAoGALdoF4VJADL4t4/UDF/23\nvu8V2v6ETWjWsLAPOnKTk9cTrSbew0rf7rcm8SsjkXQKLTW3e6e5xzzYcXC/gbY8\nUsg4WtAgX3DcSvlhY/oKJJCjDjrgAiHGDSjY5UabUuBcEpIi+wAgKKiF3ErxUh7y\nnVAR+6Mmu2ABNzpIHlNCMyc=\n-----END PRIVATE KEY-----\n'
            }
        };
        
        // Forçar uso da API real - sem mock data
        this.useMockData = false;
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
    }

    /**
     * Initialize API service with configuration
     */
    async initialize(config = {}) {
        this.config = { ...this.config, ...config };
        
        // Try to use real API first
        try {
            await this.testConnection();
            this.useMockData = false;
            console.log('✅ Google Sheets API connection established');
        } catch (error) {
            console.warn('⚠️ API connection failed, using mock data:', error.message);
            this.useMockData = true;
        }
    }

    /**
     * Test connection to Google Sheets API
     */
    async testConnection() {
        // Forçar uso da API real
        this.useMockData = false;
        console.log('� Testing real Google Sheets API connection...');
        
        // Tentar conectar à API real
        try {
            const range = `${this.config.sheets.products}!A1:C1`;
            const url = `${this.config.baseUrl}/${this.config.spreadsheetId}/values/${range}?key=${this.config.apiKey}`;
            
            console.log('🔗 Testing URL:', url);
            
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`API connection failed: ${response.status} - ${response.statusText}`);
            }
            
            console.log('✅ Google Sheets API connection established');
            return true;
        } catch (error) {
            console.error('❌ API connection failed:', error.message);
            throw error;
        }
    }

    /**
     * Get all products from Google Sheets API only
     */
    async getProducts() {
        // Nunca usar mock data - sempre tentar API
        console.log('📦 Loading products from Google Sheets API...');

        try {
            const range = `${this.config.sheets.products}!A:C`;
            const url = `${this.config.baseUrl}/${this.config.spreadsheetId}/values/${range}?key=${this.config.apiKey}`;
            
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
            const product = {};
            
            headers.forEach((header, index) => {
                const value = row[index];
                switch (header.toLowerCase()) {
                    case 'id':
                        product.id = parseInt(value) || i;
                        break;
                    case 'name':
                    case 'nome':
                        product.name = value || '';
                        break;
                    case 'price':
                    case 'preço':
                        product.price = parseFloat(value) || 0;
                        break;
                    case 'stock':
                    case 'estoque':
                        product.stock = parseInt(value) || 0;
                        break;
                    case 'category':
                    case 'categoria':
                        product.category = value || '';
                        break;
                    case 'description':
                    case 'descrição':
                        product.description = value || '';
                        break;
                    case 'image':
                    case 'imagem':
                        product.image = value || '🍷';
                        break;
                }
            });
            
            products.push(product);
        }
        
        return products;
    }

    /**
     * Update product stock after order
     */
    async updateStock(productId, quantity) {
        if (this.useMockData) {
            // Update mock data
            const product = this.mockProducts.find(p => p.id === productId);
            if (product) {
                product.stock = Math.max(0, product.stock - quantity);
                console.log(`Mock: Updated stock for product ${productId}: ${product.stock}`);
            }
            return true;
        }

        try {
            // Find the row with the product
            const range = `${this.config.sheets.products}!A:G`;
            const url = `${this.config.baseUrl}/${this.config.spreadsheetId}/values/${range}?key=${this.config.apiKey}`;
            
            const response = await fetch(url);
            const data = await response.json();
            
            const headers = data.values[0];
            const stockIndex = headers.findIndex(h => h.toLowerCase() === 'stock' || h.toLowerCase() === 'estoque');
            const productIndex = data.values.findIndex(row => parseInt(row[0]) === productId);
            
            if (productIndex === -1 || stockIndex === -1) {
                throw new Error('Product not found or stock column missing');
            }
            
            // Update stock
            const currentStock = parseInt(data.values[productIndex][stockIndex]) || 0;
            const newStock = Math.max(0, currentStock - quantity);
            
            const updateRange = `${this.config.sheets.products}!${String.fromCharCode(65 + stockIndex)}${productIndex + 1}`;
            const updateUrl = `${this.config.baseUrl}/${this.config.spreadsheetId}/values/${updateRange}?key=${this.config.apiKey}&valueInputOption=USER_ENTERED`;
            
            const updateResponse = await fetch(updateUrl, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    values: [[newStock]]
                })
            });
            
            if (!updateResponse.ok) {
                throw new Error(`Failed to update stock: ${updateResponse.status}`);
            }
            
            return true;
        } catch (error) {
            console.error('Error updating stock:', error);
            throw error;
        }
    }

    /**
     * Create a new order in Google Sheets
     */
    async createOrder(orderData) {
        if (this.useMockData) {
            // Simulate order creation
            await this.delay(500);
            console.log('Mock: Order created:', orderData);
            return {
                success: true,
                orderId: `ORDER_${Date.now()}`,
                timestamp: new Date().toISOString()
            };
        }

        try {
            const orderRow = [
                orderData.orderId || `ORDER_${Date.now()}`,
                new Date().toISOString(),
                orderData.customerName || '',
                orderData.customerPhone || '',
                orderData.total || 0,
                JSON.stringify(orderData.items || []),
                orderData.status || 'pending'
            ];
            
            const range = `${this.config.sheets.orders}!A:G`;
            const url = `${this.config.baseUrl}/${this.config.spreadsheetId}/values/${range}:append?key=${this.config.apiKey}&valueInputOption=USER_ENTERED`;
            
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    values: [orderRow]
                })
            });
            
            if (!response.ok) {
                throw new Error(`Failed to create order: ${response.status}`);
            }
            
            const result = await response.json();
            return {
                success: true,
                orderId: orderRow[0],
                timestamp: orderRow[1],
                range: result.updates.updatedRange
            };
        } catch (error) {
            console.error('Error creating order:', error);
            throw error;
        }
    }

    /**
     * Get current stock levels for admin panel
     */
    async getStockLevels() {
        if (this.useMockData) {
            await this.delay(600);
            return this.mockProducts.map(product => ({
                id: product.id,
                name: product.name,
                stock: product.stock,
                category: product.category,
                lastUpdated: new Date().toISOString()
            }));
        }

        try {
            const products = await this.getProducts();
            return products.map(product => ({
                id: product.id,
                name: product.name,
                stock: product.stock,
                category: product.category,
                lastUpdated: new Date().toISOString()
            }));
        } catch (error) {
            console.error('Error fetching stock levels:', error);
            throw error;
        }
    }

    /**
     * Search products by name or category
     */
    async searchProducts(query) {
        const products = await this.getProducts();
        const searchTerm = query.toLowerCase();
        
        return products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }

    /**
     * Get products by category
     */
    async getProductsByCategory(category) {
        const products = await this.getProducts();
        return products.filter(product => 
            product.category.toLowerCase() === category.toLowerCase()
        );
    }

    /**
     * Bulk update stock for multiple products
     */
    async bulkUpdateStock(updates) {
        if (this.useMockData) {
            for (const update of updates) {
                await this.updateStock(update.productId, update.quantity);
            }
            return true;
        }

        try {
            const promises = updates.map(update => 
                this.updateStock(update.productId, update.quantity)
            );
            
            await Promise.all(promises);
            return true;
        } catch (error) {
            console.error('Error in bulk stock update:', error);
            throw error;
        }
    }

    /**
     * Get order history (for admin panel)
     */
    async getOrderHistory() {
        if (this.useMockData) {
            await this.delay(400);
            return [
                {
                    orderId: 'ORDER_001',
                    timestamp: '2024-01-15T20:30:00Z',
                    customerName: 'João Silva',
                    customerPhone: '11999999999',
                    total: 156.80,
                    items: [
                        { id: 1, name: 'Vinho Tinto Merlot', quantity: 2, price: 89.90 },
                        { id: 2, name: 'Cerveja Artesanal IPA', quantity: 1, price: 12.90 }
                    ],
                    status: 'completed'
                }
            ];
        }

        try {
            const range = `${this.config.sheets.orders}!A:G`;
            const url = `${this.config.baseUrl}/${this.config.spreadsheetId}/values/${range}?key=${this.config.apiKey}`;
            
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Failed to fetch orders: ${response.status}`);
            }
            
            const data = await response.json();
            return this.parseOrdersData(data.values);
        } catch (error) {
            console.error('Error fetching order history:', error);
            throw error;
        }
    }

    /**
     * Parse orders data from Google Sheets format
     */
    parseOrdersData(values) {
        if (!values || values.length < 2) return [];
        
        const headers = values[0];
        const orders = [];
        
        for (let i = 1; i < values.length; i++) {
            const row = values[i];
            const order = {};
            
            headers.forEach((header, index) => {
                const value = row[index];
                switch (header.toLowerCase()) {
                    case 'orderid':
                    case 'order_id':
                        order.orderId = value || '';
                        break;
                    case 'timestamp':
                        order.timestamp = value || '';
                        break;
                    case 'customername':
                    case 'customer_name':
                        order.customerName = value || '';
                        break;
                    case 'customerphone':
                    case 'customer_phone':
                        order.customerPhone = value || '';
                        break;
                    case 'total':
                        order.total = parseFloat(value) || 0;
                        break;
                    case 'items':
                        order.items = value ? JSON.parse(value) : [];
                        break;
                    case 'status':
                        order.status = value || 'pending';
                        break;
                }
            });
            
            orders.push(order);
        }
        
        return orders;
    }

    /**
     * Utility function to simulate delay
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Switch between mock data and real API
     */
    setUseMockData(useMock) {
        this.useMockData = useMock;
        console.log(`API Service: ${useMock ? 'Using mock data' : 'Using real API'}`);
    }

    /**
     * Get API status
     */
    getApiStatus() {
        return {
            useMockData: this.useMockData,
            configured: !!(this.config.apiKey && this.config.spreadsheetId),
            spreadsheetId: this.config.spreadsheetId,
            sheets: this.config.sheets
        };
    }
}

// Export for use in other modules
window.ApiService = ApiService;
