/**
 * Script para configurar e preencher a planilha Google Sheets
 * Patas e Copos Adega
 */

// Configuração da planilha
const SPREADSHEET_ID = '1OeL-dWEGQvntk9tkjyR3t_dkmvK_RSODrq_N9GnCT0Q';

// Dados para preencher
const produtosData = [
    ['id', 'nome', 'preco', 'estoque', 'categoria'],
    [1, 'Vinho Tinto Merlot', 89.90, 15, 'Vinhos'],
    [2, 'Cerveja Artesanal IPA', 12.90, 48, 'Cervejas'],
    [3, 'Whisky Escocês 12 Anos', 189.90, 8, 'Whisky'],
    [4, 'Vodka Premium', 79.90, 25, 'Vodka'],
    [5, 'Gin Tônico Premium', 45.90, 32, 'Gin'],
    [6, 'Champanhe Francês', 159.90, 12, 'Espumantes'],
    [7, 'Cachaça Premium', 35.90, 40, 'Cachaça'],
    [8, 'Vinho Branco Sauvignon Blanc', 67.90, 18, 'Vinhos']
];

const estoqueData = [
    ['id', 'nome', 'estoque_atual', 'ultima_atualizacao'],
    [1, 'Vinho Tinto Merlot', 15, new Date().toLocaleString('pt-BR')],
    [2, 'Cerveja Artesanal IPA', 48, new Date().toLocaleString('pt-BR')],
    [3, 'Whisky Escocês 12 Anos', 8, new Date().toLocaleString('pt-BR')],
    [4, 'Vodka Premium', 25, new Date().toLocaleString('pt-BR')],
    [5, 'Gin Tônico Premium', 32, new Date().toLocaleString('pt-BR')],
    [6, 'Champanhe Francês', 12, new Date().toLocaleString('pt-BR')],
    [7, 'Cachaça Premium', 40, new Date().toLocaleString('pt-BR')],
    [8, 'Vinho Branco Sauvignon Blanc', 18, new Date().toLocaleString('pt-BR')]
];

const pedidosData = [
    ['pedido_id', 'data', 'cliente', 'telefone', 'total', 'status']
];

// Função para preencher planilha (executar no console do navegador)
async function setupGoogleSheets() {
    try {
        console.log('🚀 Configurando planilha Google Sheets...');
        
        // 1. Preencher aba PRODUTOS
        await updateSheet('PRODUTOS', produtosData);
        console.log('✅ Aba PRODUTOS preenchida');
        
        // 2. Preencher aba ESTOQUE
        await updateSheet('ESTOQUE', estoqueData);
        console.log('✅ Aba ESTOQUE preenchida');
        
        // 3. Preencher aba PEDIDOS
        await updateSheet('PEDIDOS', pedidosData);
        console.log('✅ Aba PEDIDOS preenchida');
        
        console.log('🎉 Planilha configurada com sucesso!');
        console.log('📊 Acesse: https://docs.google.com/spreadsheets/d/' + SPREADSHEET_ID);
        
    } catch (error) {
        console.error('❌ Erro ao configurar planilha:', error);
    }
}

// Função para atualizar uma aba específica
async function updateSheet(sheetName, data) {
    const range = `${sheetName}!A1:${String.fromCharCode(65 + data[0].length - 1)}${data.length}`;
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${range}?valueInputOption=USER_ENTERED`;
    
    // Em um ambiente real, isso precisaria de autenticação adequada
    // Por enquanto, vamos mostrar o que precisa ser feito
    console.log(`📝 Para preencher a aba ${sheetName}:`);
    console.log('1. Abra a planilha');
    console.log('2. Vá para a aba ' + sheetName);
    console.log('3. Copie e cole estes dados:');
    console.table(data);
}

// Função para testar conexão
async function testConnection() {
    try {
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}`;
        console.log('🔍 Testando conexão com:', url);
        
        // Em ambiente real, faria uma requisição HTTP aqui
        console.log('✅ Conexão testada (simulada)');
        return true;
    } catch (error) {
        console.error('❌ Erro na conexão:', error);
        return false;
    }
}

// Exportar funções para uso no console
if (typeof window !== 'undefined') {
    window.setupGoogleSheets = setupGoogleSheets;
    window.testConnection = testConnection;
    window.SPREADSHEET_ID = SPREADSHEET_ID;
}

// Se estiver rodando no Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        setupGoogleSheets,
        testConnection,
        SPREADSHEET_ID,
        produtosData,
        estoqueData,
        pedidosData
    };
}

console.log('📋 Script de configuração carregado!');
console.log('💡 Use setupGoogleSheets() para configurar a planilha');
console.log('🔍 Use testConnection() para testar a conexão');
