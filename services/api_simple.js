/**
 * API Service Simplified - Sem autenticação complexa
 * Usa planilha pública ou acesso compartilhado
 */

class SimpleApiService {
    constructor() {
        // Configuração simplificada
        this.config = {
            spreadsheetId: '1OeL-dWEGQvntk9tkjyR3t_dkmvK_RSODrq_N9GnCT0Q',
            // URL pública para exportação CSV (não precisa de API Key)
            csvUrl: `https://docs.google.com/spreadsheets/d/1OeL-dWEGQvntk9tkjyR3t_dkmvK_RSODrq_N9GnCT0Q/gviz/tq?tqx=out:csv&sheet=PRODUTOS`
        };
        
        console.log('📋 Using simplified API - no authentication required');
    }

    /**
     * Get products from Google Sheets via CSV export
     */
    async getProducts() {
        console.log('📦 Loading products from Google Sheets (CSV export)...');
        
        try {
            console.log('🔗 Fetching CSV from:', this.config.csvUrl);
            
            const response = await fetch(this.config.csvUrl);
            if (!response.ok) {
                throw new Error(`Failed to fetch CSV: ${response.status} - ${response.statusText}`);
            }
            
            const csvText = await response.text();
            console.log('📊 Raw CSV data:', csvText);
            
            const products = this.parseCSV(csvText);
            console.log('✅ Products loaded:', products.length);
            
            return products;
            
        } catch (error) {
            console.error('❌ Error fetching products:', error);
            throw error;
        }
    }

    /**
     * Parse CSV data to product objects
     */
    parseCSV(csvText) {
        if (!csvText) {
            console.log('⚠️ No CSV data received');
            return [];
        }
        
        const lines = csvText.split('\n').filter(line => line.trim());
        if (lines.length < 2) {
            console.log('⚠️ CSV has no data rows');
            return [];
        }
        
        // Parse header
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        console.log('📊 CSV Headers:', headers);
        
        // Parse data rows
        const products = [];
        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(',').map(v => v.trim().replace(/"/g, ''));
            
            if (values.length >= 3) {
                const product = {
                    id: i,
                    name: values[0] || 'Product ' + i,
                    price: parseFloat(values[1]) || 0,
                    stock: parseInt(values[2]) || 0,
                    category: 'Combos',
                    description: `${values[0] || 'Product'} - R$ ${values[1] || '0'}`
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
        console.log('🔗 Testing simplified CSV connection...');
        
        try {
            const response = await fetch(this.config.csvUrl);
            if (response.ok) {
                console.log('✅ CSV connection successful');
                return true;
            } else {
                throw new Error(`CSV connection failed: ${response.status}`);
            }
        } catch (error) {
            console.error('❌ CSV connection failed:', error.message);
            throw error;
        }
    }

    /**
     * Initialize service
     */
    async initialize() {
        try {
            await this.testConnection();
            console.log('✅ Simple API initialized successfully');
        } catch (error) {
            console.warn('⚠️ Simple API initialization failed:', error.message);
            throw error;
        }
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SimpleApiService;
}

if (typeof window !== 'undefined') {
    window.SimpleApiService = SimpleApiService;
}
