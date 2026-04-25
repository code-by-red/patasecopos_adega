/**
 * Proxy Server para Google Sheets API
 * Executar com: node proxy-server.js
 * Servirá em http://localhost:3001
 */

const http = require('http');
const https = require('https');
const url = require('url');

// Configuração
const PORT = 3001;
const SPREADSHEET_ID = '1OeL-dWEGQvntk9tkjyR3t_dkmvK_RSODrq_N9GnCT0Q';

// Proxy server
const server = http.createServer(async (req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    // Handle preflight requests
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    try {
        const parsedUrl = url.parse(req.url, true);
        const path = parsedUrl.pathname;
        
        console.log(`📡 ${req.method} ${path}`);
        
        // Proxy para Google Sheets API
        if (path.startsWith('/api/sheets/')) {
            await handleSheetsProxy(req, res, parsedUrl);
        } else {
            // Outras rotas
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Not found' }));
        }
    } catch (error) {
        console.error('❌ Server error:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Internal server error' }));
    }
});

async function handleSheetsProxy(req, res, parsedUrl) {
    const sheetPath = parsedUrl.pathname.replace('/api/sheets/', '');
    
    // Construir URL do Google Sheets API
    const sheetsUrl = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/${sheetPath}`;
    
    console.log('🔗 Proxying to:', sheetsUrl);
    
    // Fazer requisição para Google Sheets API
    const options = {
        method: req.method,
        headers: {
            'Content-Type': 'application/json',
            // Adicionar headers se necessário
            ...req.headers
        }
    };
    
    const proxyReq = https.request(sheetsUrl, options, (proxyRes) => {
        let data = '';
        
        proxyRes.on('data', (chunk) => {
            data += chunk;
        });
        
        proxyRes.on('end', () => {
            console.log('✅ Response from Google Sheets:', proxyRes.statusCode);
            
            // Retornar resposta do Google Sheets
            res.writeHead(proxyRes.statusCode, {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            });
            res.end(data);
        });
    });
    
    proxyReq.on('error', (error) => {
        console.error('❌ Proxy request error:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Proxy request failed' }));
    });
    
    // Enviar corpo da requisição se existir
    if (req.method !== 'GET' && req.method !== 'HEAD') {
        req.on('data', (chunk) => {
            proxyReq.write(chunk);
        });
        
        req.on('end', () => {
            proxyReq.end();
        });
    } else {
        proxyReq.end();
    }
}

// Iniciar servidor
server.listen(PORT, () => {
    console.log(`🚀 Proxy server running on http://localhost:${PORT}`);
    console.log(`📊 Proxying Google Sheets API for spreadsheet: ${SPREADSHEET_ID}`);
    console.log(`🔗 Example: http://localhost:${PORT}/api/sheets/values/PRODUTOS!A:C`);
});

// Tratamento de erros
server.on('error', (error) => {
    console.error('❌ Server error:', error);
});

module.exports = server;
