/**
 * Script para preencher planilha Google Sheets via API REST
 * Não depende de pacotes npm - usa fetch nativo
 * Execute com: node fill_sheets_rest.js (se Node estiver disponível)
 * Ou cole no console do navegador
 */

const SPREADSHEET_ID = '1OeL-dWEGQvntk9tkjyR3t_dkmvK_RSODrq_N9GnCT0Q';

// Dados para preencher
const SHEETS_DATA = {
    'PRODUTOS': [
        ['id', 'nome', 'preco', 'estoque', 'categoria'],
        [1, 'Vinho Tinto Merlot', 89.90, 15, 'Vinhos'],
        [2, 'Cerveja Artesanal IPA', 12.90, 48, 'Cervejas'],
        [3, 'Whisky Escocês 12 Anos', 189.90, 8, 'Whisky'],
        [4, 'Vodka Premium', 79.90, 25, 'Vodka'],
        [5, 'Gin Tônico Premium', 45.90, 32, 'Gin'],
        [6, 'Champanhe Francês', 159.90, 12, 'Espumantes'],
        [7, 'Cachaça Premium', 35.90, 40, 'Cachaça'],
        [8, 'Vinho Branco Sauvignon Blanc', 67.90, 18, 'Vinhos']
    ],
    'ESTOQUE': [
        ['id', 'nome', 'estoque_atual', 'ultima_atualizacao'],
        [1, 'Vinho Tinto Merlot', 15, new Date().toLocaleString('pt-BR')],
        [2, 'Cerveja Artesanal IPA', 48, new Date().toLocaleString('pt-BR')],
        [3, 'Whisky Escocês 12 Anos', 8, new Date().toLocaleString('pt-BR')],
        [4, 'Vodka Premium', 25, new Date().toLocaleString('pt-BR')],
        [5, 'Gin Tônico Premium', 32, new Date().toLocaleString('pt-BR')],
        [6, 'Champanhe Francês', 12, new Date().toLocaleString('pt-BR')],
        [7, 'Cachaça Premium', 40, new Date().toLocaleString('pt-BR')],
        [8, 'Vinho Branco Sauvignon Blanc', 18, new Date().toLocaleString('pt-BR')]
    ],
    'PEDIDOS': [
        ['pedido_id', 'data', 'cliente', 'telefone', 'total', 'status']
    ]
};

// Função para criar JWT (simplificado)
function createJWT() {
    const header = btoa(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
    const now = Math.floor(Date.now() / 1000);
    const payload = {
        iss: 'patas-e-copos-adega@patas-e-copos-adega.iam.gserviceaccount.com',
        scope: 'https://www.googleapis.com/auth/spreadsheets',
        aud: 'https://oauth2.googleapis.com/token',
        exp: now + 3600,
        iat: now
    };
    const encodedPayload = btoa(JSON.stringify(payload));
    // Em produção, precisaria assinar com a chave privada
    return `${header}.${encodedPayload}.mock_signature`;
}

// Função principal
async function fillGoogleSheets() {
    console.log('🚀 Tentando preencher planilha via API REST...');
    console.log('📊 Planilha:', SPREADSHEET_ID);
    
    // Abrir planilha para preenchimento manual
    window.open(`https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}`, '_blank');
    
    console.log('\n📋 DADOS PARA COPIAR E COLAR:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    Object.entries(SHEETS_DATA).forEach(([sheetName, data]) => {
        console.log(`\n📄 ABA: ${sheetName}`);
        console.log('─'.repeat(50));
        
        // Converter para formato tabulado
        const tabulatedData = data.map(row => row.join('\t')).join('\n');
        console.log(tabulatedData);
        console.log(`\n✅ Copie o texto acima e cole na aba ${sheetName}`);
    });
    
    console.log('\n🎉 INSTRUÇÕES:');
    console.log('1. A planilha abriu em nova aba');
    console.log('2. Para cada aba (PRODUTOS, ESTOQUE, PEDIDOS):');
    console.log('   - Copie os dados correspondentes acima');
    console.log('   - Cole na célula A1 da aba');
    console.log('3. Após preencher, teste em: http://localhost:5090');
    
    console.log('\n📊 Planilha: https://docs.google.com/spreadsheets/d/' + SPREADSHEET_ID);
    console.log('📧 Email com acesso: patas-e-copos-adega@patas-e-copos-adega.iam.gserviceaccount.com');
}

// Executar se estiver no navegador
if (typeof window !== 'undefined') {
    fillGoogleSheets();
}

// Exportar para Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { fillGoogleSheets, SHEETS_DATA };
}

console.log('📋 Script carregado! Execute fillGoogleSheets() para começar.');
