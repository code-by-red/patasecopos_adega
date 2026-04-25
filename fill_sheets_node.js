/**
 * Script Node.js para preencher planilha Google Sheets
 * Executar com: node fill_sheets_node.js
 */

const { GoogleSpreadsheet } = require('google-spreadsheet');
const fs = require('fs');

// Configuração
const SPREADSHEET_ID = '1OeL-dWEGQvntk9tkjyR3t_dkmvK_RSODrq_N9GnCT0Q';
const SERVICE_ACCOUNT_EMAIL = 'patas-e-copos-adega@patas-e-copos-adega.iam.gserviceaccount.com';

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

async function fillGoogleSheets() {
    console.log('🚀 Iniciando preenchimento da planilha...');
    console.log('📊 Spreadsheet ID:', SPREADSHEET_ID);
    
    try {
        // Inicializar credenciais do service account
        const creds = {
            client_email: SERVICE_ACCOUNT_EMAIL,
            private_key: `-----BEGIN PRIVATE KEY-----
MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCz7BMJTjTqk5OL
JeF0VKazQrna5LHCwPJyDoQoC9G+AetBNoeM8zBAJkiFd75iAJ/UpAlGMvK9wXNi
Ip3njimvduo6IxoQLptPRwD5GI8XcmcU5JAeGS2T0yMQBgO3f5JDixAfA19NGwHc
OB/lArpGayN8nDhhk35fZozN771lu4Z1OuxX5JuWxFqMXYC0mtcXVR2swOiUHtEb
V5SSzrmgmzyXEcix1FgL69+bpji3tKV0kcZ45YcDyoIllmYq0R03kYPKG/O+GW54
iG9356+noHCI4H0TsuEDEZiYNfnZPIuoD/C1+pqocxHiEQl3VrfjD7/+/QiN0HEo
yVmcixATAgMBAAECggEACP0ALnTTu+xHcKohyzf3Y/kvY7oND1eoRP5op79/aOib
ohRhTS9Q98Nx2AkVX7v8QBk5xWICMmyZoQttrAW0G2nrZaAfSzOo2psHd2o8q8Ux
VR/d+0LyvfHMTJ6gTOh4nBs0YPhAKI/y1deP8Fbki2QKz8zWHDnMFGQBIMCbS5uv
MV05tCcEYcRCPSY7t5TW1NYozWCqV4MTFJcJjVzoEA3oOXmAnT9bX46/L+9Ddyww
Jg9oMUVC+CD5kbbB+ry+6S4puOmJXm8AkNpzCN4AzducpF91kUYSJ0Y5U2ctrhEp
s2klNDfORLGeJeI6D2ey1ycIVKaf7CvzWU11/1MyMQKBgQDhyLkUwR6Zewfn34/U
Vjr9oY/bujknC+aOnu7bu0DTbAVocQzh89kGKTbxE2UTjixjwjrZlKUSe8hxEMoW
PS08hme2SBA39onARJ61tUa17SreHXqe2/e60riygF9Wy8V7zqTBoWkVnK4Aswuw
82+0q4KApB9moXnUUV4naChf5wKBgQDMACPFp0s0jxjeyEo+SgBES6A5EdlA+IyB
EM7UVZBKNz8DlMKWdWwGH9fnSQpNKY8wyazqpjXNZ6QakRj21D/R12SwVij0jJNb
BJsSy8Y4cvWcbeRjFiMIXuuKKzDJHOGTys8QoqRnc03+TNxgrQzWlMQttVZQ2q1J
ZBnGZRV49QKBgQCwbPICf6zzbSmOTCjNWNwbmAUbQvapxijQROyMElPjYMMRC1Vv
seVhZQ8jbW5Ly4pwITNvFTGvsb28a8wdeIxCgRvFWaYitKiK7pO9lPq96abXjN1m
CKgY+dOM17an0e5sgdpH22KLmrR0o3N9P5uH54TAFH7c6UyTVUlnLYJu/QKBgF8E
TaUZN7kiUYYqqhH7K8ajptwOCS/u1Jqk9oEF3XAD7XDAkCW+SXNMz6YlagvoqI4j
0Ut14Sdr9458OLF2yMb3WSmc5/SHqXbCXWxSx1+xg965fJ/+RpD2jSTM2ytBLXxG
AU4RQxwAI7qnmBnbYFht8DYN+Ucto3rEihDTMj4lAoGALdoF4VJADL4t4/UDF/23
vu8V2v6ETWjWsLAPOnKTk9cTrSbew0rf7rcm8SsjkXQKLTW3e6e5xzzYcXC/gbY8
Usg4WtAgX3DcSvlhY/oKJJCjDjrgAiHGDSjY5UabUuBcEpIi+wAgKKiF3ErxUh7y
nVAR+6Mmu2ABNzpIHlNCMyc=
-----END PRIVATE KEY-----`
        };

        // Conectar à planilha
        console.log('🔗 Conectando à planilha...');
        const doc = new GoogleSpreadsheet(SPREADSHEET_ID);
        
        await doc.useServiceAccountAuth(creds);
        await doc.loadInfo();
        
        console.log('✅ Conectado com sucesso!');
        console.log('📋 Título da planilha:', doc.title);
        console.log('📊 Abas encontradas:', doc.sheetCount);

        // Preencher cada aba
        for (const [sheetName, data] of Object.entries(SHEETS_DATA)) {
            console.log(`📝 Processando aba: ${sheetName}`);
            
            // Verificar se a aba existe
            let sheet = doc.sheetsByTitle[sheetName];
            if (!sheet) {
                console.log(`⚠️ Aba "${sheetName}" não encontrada. Criando nova aba...`);
                sheet = await doc.addSheet({ title: sheetName });
                console.log(`✅ Aba "${sheetName}" criada`);
            }
            
            // Limpar dados existentes
            await sheet.clear();
            console.log(`🧹 Aba "${sheetName}" limpa`);
            
            // Adicionar novos dados
            await sheet.addRows(data);
            console.log(`✅ Aba "${sheetName}" preenchida com ${data.length} linhas`);
        }

        console.log('\n🎉 Planilha preenchida com sucesso!');
        console.log('📊 Acesse: https://docs.google.com/spreadsheets/d/' + SPREADSHEET_ID);
        console.log('🌐 Teste o site: http://localhost:5090');
        
        return true;
        
    } catch (error) {
        console.error('❌ Erro ao preencher planilha:', error);
        console.log('\n🔍 Soluções possíveis:');
        console.log('1. Verifique se o email tem permissão de editor');
        console.log('2. Verifique se a planilha está compartilhada corretamente');
        console.log('3. Tente preencher manualmente usando o arquivo DADOS_PARA_PLANILHA.txt');
        
        return false;
    }
}

// Executar função principal
if (require.main === module) {
    fillGoogleSheets()
        .then(success => {
            if (success) {
                console.log('\n✅ Processo concluído com sucesso!');
                process.exit(0);
            } else {
                console.log('\n❌ Processo falhou. Verifique os erros acima.');
                process.exit(1);
            }
        })
        .catch(error => {
            console.error('❌ Erro fatal:', error);
            process.exit(1);
        });
}

module.exports = { fillGoogleSheets, SHEETS_DATA };
