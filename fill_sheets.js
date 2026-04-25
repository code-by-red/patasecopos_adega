/**
 * Script para preencher automaticamente a planilha Google Sheets
 * Executar no console do navegador com: fillGoogleSheets()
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

// Função principal para preencher a planilha
async function fillGoogleSheets() {
    console.log('🚀 Iniciando preenchimento da planilha...');
    console.log('📊 Planilha ID:', SPREADSHEET_ID);
    
    try {
        // Para cada aba
        for (const [sheetName, data] of Object.entries(SHEETS_DATA)) {
            console.log(`📝 Preenchendo aba: ${sheetName}`);
            
            // Preparar range
            const range = `${sheetName}!A1:${String.fromCharCode(65 + data[0].length - 1)}${data.length}`;
            
            // Preparar URL da API
            const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${range}?valueInputOption=USER_ENTERED`;
            
            // Preparar corpo da requisição
            const body = JSON.stringify({
                values: data,
                majorDimension: 'ROWS'
            });
            
            console.log(`📋 Dados para ${sheetName}:`, data);
            console.log(`🔗 URL: ${url}`);
            console.log(`📦 Body:`, body);
            
            // Tentar fazer a requisição
            try {
                const response = await fetch(url, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': 'Bearer YOUR_ACCESS_TOKEN' // Precisa de token real
                    },
                    body: body
                });
                
                if (response.ok) {
                    console.log(`✅ Aba ${sheetName} preenchida com sucesso!`);
                } else {
                    console.log(`⚠️ Erro ao preencher aba ${sheetName}:`, response.status);
                    console.log('📋 Você precisará preencher manualmente. Copie os dados abaixo:');
                    console.table(data);
                }
            } catch (error) {
                console.log(`⚠️ Erro de conexão com aba ${sheetName}:`, error.message);
                console.log('📋 Copie e cole manualmente os dados:');
                console.table(data);
            }
        }
        
        console.log('🎉 Processo concluído!');
        console.log('🌐 Teste o site em: http://localhost:5090');
        
    } catch (error) {
        console.error('❌ Erro geral:', error);
    }
}

// Função para gerar dados formatados para copiar e colar
function generateCopyPasteData() {
    console.log('📋 DADOS PARA COPIAR E COLAR:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    Object.entries(SHEETS_DATA).forEach(([sheetName, data]) => {
        console.log(`\n📄 ABA: ${sheetName}`);
        console.log('─'.repeat(50));
        
        // Converter para formato tabulado
        const tabulatedData = data.map(row => row.join('\t')).join('\n');
        console.log(tabulatedData);
        console.log('\n✅ Copie o texto acima e cole na aba ' + sheetName);
    });
    
    console.log('\n🔗 Planilha: https://docs.google.com/spreadsheets/d/' + SPREADSHEET_ID);
    console.log('📧 Email com acesso: patas-e-copos-adega@patas-e-copos-adega.iam.gserviceaccount.com');
}

// Função para verificar configuração
function checkConfiguration() {
    console.log('🔍 Verificando configuração...');
    console.log('📊 Spreadsheet ID:', SPREADSHEET_ID);
    console.log('📧 Email de serviço: patas-e-copos-adega@patas-e-copos-adega.iam.gserviceaccount.com');
    console.log('🔗 Link da planilha: https://docs.google.com/spreadsheets/d/' + SPREADSHEET_ID);
    
    console.log('\n✅ Verificações manuais:');
    console.log('1. Abra a planilha pelo link acima');
    console.log('2. Verifique se o email tem permissão de editor');
    console.log('3. Crie as 3 abas: PRODUTOS, ESTOQUE, PEDIDOS');
    console.log('4. Execute generateCopyPasteData() para copiar os dados');
}

// Exportar funções para o console
if (typeof window !== 'undefined') {
    window.fillGoogleSheets = fillGoogleSheets;
    window.generateCopyPasteData = generateCopyPasteData;
    window.checkConfiguration = checkConfiguration;
    window.SHEETS_DATA = SHEETS_DATA;
}

// Auto-executar verificação
console.log('📋 Script de preenchimento carregado!');
console.log('💡 Comandos disponíveis:');
console.log('   fillGoogleSheets() - Tentar preencher via API');
console.log('   generateCopyPasteData() - Gerar dados para copiar/colar');
console.log('   checkConfiguration() - Verificar configuração');
