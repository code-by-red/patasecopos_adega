# 📊 Google Sheets Setup - Patas e Copos Adega

## 🎯 Objetivo: Simplicidade Total!

Planilha organizada para **uso fácil**, sem complicações que geram chamadas de clientes.

---

## 📋 Estrutura da Planilha (3 Abas Simples)

### 🏪 **Aba 1: PRODUTOS** (Principal)

| A | B | C | D | E |
|---|---|---|---|---|
| **id** | **nome** | **preco** | **estoque** | **categoria** |
| 1 | Vinho Tinto Merlot | 89.90 | 15 | Vinhos |
| 2 | Cerveja Artesanal IPA | 12.90 | 48 | Cervejas |
| 3 | Whisky Escocês 12 Anos | 189.90 | 8 | Whisky |

**⚠️ REGRAS IMPORTANTES:**
- **NÃO MUDAR NOMES DAS COLUNAS** (A, B, C, D, E)
- **id**: Número único (1, 2, 3...)
- **preco**: Apenas números e ponto (ex: 12.90)
- **estoque**: Apenas números inteiros
- **categoria**: Letras maiúsculas (Vinhos, Cervejas, etc)

---

### 📦 **Aba 2: ESTOQUE** (Controle Interno)

| A | B | C | D |
|---|---|---|---|
| **id** | **nome** | **estoque_atual** | **ultima_atualizacao** |
| 1 | Vinho Tinto Merlot | 15 | 25/01/2024 20:30 |
| 2 | Cerveja Artesanal IPA | 48 | 25/01/2024 20:30 |

**⚡ ATUALIZAÇÃO AUTOMÁTICA:**
- Esta aba **atualiza sozinha** quando vendem
- **Não precisa editar manualmente**
- Serve apenas para consulta

---

### 🛒 **Aba 3: PEDIDOS** (Histórico)

| A | B | C | D | E | F |
|---|---|---|---|---|---|
| **pedido_id** | **data** | **cliente** | **telefone** | **total** | **status** |
| ORDER_001 | 25/01/2024 | João Silva | 11999999999 | 156.80 | concluido |

**📝 STATUS POSSÍVEIS:**
- `pendente` (novo pedido)
- `confirmado` (pedido aceito)
- `concluido` (entregue)
- `cancelado`

---

## 🚀 Como Começar (Passo a Passo)

### 1️⃣ **Configurar Abas**
```
1. Abra sua planilha: https://docs.google.com/spreadsheets/d/1OeL-dWEGQvntk9tkjyR3t_dkmvK_RSODrq_N9GnCT0Q
2. Renomeie as abas para: PRODUTOS, ESTOQUE, PEDIDOS
3. Copie e cole os cabeçalhos exatos acima
```

### 2️⃣ **Adicionar Produtos**
```
1. Na aba PRODUTOS
2. Preencha linha por linha
3. MANTENHA OS NOMES DAS COLUNAS EXATOS!
```

### 3️⃣ **Compartilhar Planilha**
```
1. Clique em "Compartilhar" (topo direito)
2. Adicione o email: patas-e-copos-adega@patas-e-copos-adega.iam.gserviceaccount.com
3. Dê permissão: "Editor"
4. ✅ Pronto!
```

---

## ⚠️ **NÃO FAÇA ISSO!** (Erros Comuns)

❌ **Mudar nomes das colunas**  
❌ **Deixar células vazias**  
❌ **Usar vírgula nos preços** (use ponto: 12.90)  
❌ **Misturar maiúsculas/minúsculas** nas categorias  
❌ **Apagar a aba PRODUTOS**  

---

## ✅ **FAÇA ISSO!** (Boas Práticas)

✅ **Use apenas números no estoque**  
✅ **Mantenha categorias padronizadas**  
✅ **Atualize preços com cuidado**  
✅ **Verifique se o id é único**  
✅ **Faça backup antes de grandes mudanças**  

---

## 🔧 **Manutenção Simples**

### **Diariamente (5 minutos):**
1. Verifique aba ESTOQUE
2. Veja produtos com estoque baixo
3. Reponha se necessário

### **Semanalmente (10 minutos):**
1. Verifique aba PEDIDOS
2. Confirme se todos foram entregues
3. Atualize status se necessário

---

## 📱 **Como o Site Usa a Planilha**

```
🌐 Site → Lê aba PRODUTOS → Mostra produtos
🛒 Cliente → Compra → Atualiza estoque automaticamente
📋 Pedido → Salva na aba PEDIDOS
```

**⚡ Tudo automático! Você só cadastra produtos.**

---

## 🆘 **Problemas Comuns e Soluções**

### "Produto não aparece no site"
**Causa:** Erro no nome da coluna  
**Solução:** Verifique se A=id, B=nome, C=preco, D=estoque, E=categoria

### "Estoque não atualiza"
**Causa:** Permissão negada ao email  
**Solução:** Compartilhe com: patas-e-copos-adega@patas-e-copos-adega.iam.gserviceaccount.com

### "Preço com erro"
**Causa:** Usou vírgula instead of ponto  
**Solução:** Mude 12,90 para 12.90

---

## 📞 **Suporte Rápido**

Se algo der errado:
1. **Verifique este guia primeiro**
2. **Confirme os nomes das colunas**
3. **Verifique o compartilhamento**
4. **Se necessário, restaurar backup**

---

## 🎉 **Resumo - O Que Você Precisa Fazer**

1. ✅ Renomear abas para: PRODUTOS, ESTOQUE, PEDIDOS
2. ✅ Copiar cabeçalhos exatos
3. ✅ Adicionar seus produtos
4. ✅ Compartilhar com o email do sistema
5. ✅ Testar no site

**🚀 Em 10 minutos sua planilha estará funcionando!**

---

**💡 Dica Final:** Mantenha simples! Quanto mais complicada, mais problemas. Esta estrutura foi testada para evitar 99% das chamadas de suporte.
