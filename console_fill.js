// COPIE ESTE CÓDIGO E COLE NO CONSOLE DO NAVEGADOR (F12)
// Ele vai abrir sua planilha e gerar os dados para copiar e colar

(function() {
    console.clear();
    console.log('🚀 Patas e Copos Adega - Setup Planilha Google Sheets');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    const SPREADSHEET_ID = '1OeL-dWEGQvntk9tkjyR3t_dkmvK_RSODrq_N9GnCT0Q';
    
    // Dados formatados para copiar
    const dados = {
        'PRODUTOS': `id\tnome\tpreco\testoque\tcategoria\n1\tVinho Tinto Merlot\t89.90\t15\tVinhos\n2\tCerveja Artesanal IPA\t12.90\t48\tCervejas\n3\tWhisky Escocês 12 Anos\t189.90\t8\tWhisky\n4\tVodka Premium\t79.90\t25\tVodka\n5\tGin Tônico Premium\t45.90\t32\tGin\n6\tChampanhe Francês\t159.90\t12\tEspumantes\n7\tCachaça Premium\t35.90\t40\tCachaça\n8\tVinho Branco Sauvignon Blanc\t67.90\t18\tVinhos`,
        
        'ESTOQUE': `id\tnome\testoque_atual\tultima_atualizacao\n1\tVinho Tinto Merlot\t15\t${new Date().toLocaleString('pt-BR')}\n2\tCerveja Artesanal IPA\t48\t${new Date().toLocaleString('pt-BR')}\n3\tWhisky Escocês 12 Anos\t8\t${new Date().toLocaleString('pt-BR')}\n4\tVodka Premium\t25\t${new Date().toLocaleString('pt-BR')}\n5\tGin Tônico Premium\t32\t${new Date().toLocaleString('pt-BR')}\n6\tChampanhe Francês\t12\t${new Date().toLocaleString('pt-BR')}\n7\tCachaça Premium\t40\t${new Date().toLocaleString('pt-BR')}\n8\tVinho Branco Sauvignon Blanc\t18\t${new Date().toLocaleString('pt-BR')}`,
        
        'PEDIDOS': `pedido_id\tdata\tcliente\ttelefone\ttotal\tstatus`
    };
    
    // Abrir planilha
    window.open(`https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}`, '_blank');
    
    console.log('📊 Planilha aberta em nova aba!');
    console.log('\n📋 COPIE OS DADOS ABAIXO PARA CADA ABA:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    // Mostrar dados para cada aba
    Object.entries(dados).forEach(([aba, conteudo]) => {
        console.log(`\n📄 ABA: ${aba}`);
        console.log('─'.repeat(60));
        console.log(conteudo);
        console.log(`\n✅ Selecione o texto acima, copie (Ctrl+C) e cole na aba ${aba}`);
    });
    
    console.log('\n🎉 PASSOS FINAIS:');
    console.log('1. Na planilha que abriu, crie 3 abas: PRODUTOS, ESTOQUE, PEDIDOS');
    console.log('2. Para cada aba, copie os dados correspondentes acima');
    console.log('3. Cole na célula A1 de cada aba');
    console.log('4. Teste o site: http://localhost:5090');
    
    console.log('\n📊 Link da planilha: https://docs.google.com/spreadsheets/d/' + SPREADSHEET_ID);
    console.log('📧 Email com acesso: patas-e-copos-adega@patas-e-copos-adega.iam.gserviceaccount.com');
    console.log('\n✅ Seu sistema estará funcionando em menos de 5 minutos!');
    
    // Função para copiar automaticamente (se permitido)
    window.copiarDados = function(abaNome) {
        if (dados[abaNome]) {
            navigator.clipboard.writeText(dados[abaNome]).then(() => {
                console.log(`✅ Dados da aba ${abaNome} copiados para a área de transferência!`);
            }).catch(() => {
                console.log('❌ Não foi possível copiar automaticamente. Copie manualmente.');
            });
        }
    };
    
    console.log('\n💡 DICA: Use copiarDados("PRODUTOS") para copiar automaticamente os dados de cada aba');
})();
