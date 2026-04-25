# 📊 COMO CRIAR SUA PLANILHA GOOGLE SHEETS

## 🎯 Objetivo: Configurar sua planilha em 5 minutos!

Este guia mostra passo a passo como criar e configurar sua planilha Google Sheets para funcionar com o site Patas e Copos Adega.

---

## 📋 O QUE VOCÊ PRECISA:

✅ **Link da sua planilha:** https://docs.google.com/spreadsheets/d/1OeL-dWEGQvntk9tkjyR3t_dkmvK_RSODrq_N9GnCT0Q

✅ **Email com acesso:** patas-e-copos-adega@patas-e-copos-adega.iam.gserviceaccount.com

✅ **Seu site funcionando:** http://localhost:5090

---

## 🚀 PASSO A PASSO COMPLETO

### 📂 PASSO 1: ABRIR SUA PLANILHA

1. Clique no link: https://docs.google.com/spreadsheets/d/1OeL-dWEGQvntk9tkjyR3t_dkmvK_RSODrq_N9GnCT0Q
2. Faça login com sua conta Google
3. Você verá uma planilha vazia (ou com dados antigos)

**📸 O que você verá:**
- Uma tela branca do Google Sheets
- Botão "Compartilhar" no canto superior direito
- Abas na parte inferior (provavelmente "Página1")

---

### 📝 PASSO 2: CRIAR AS 3 ABAS

Você precisa criar exatamente 3 abas com estes nomes:

1. **PRODUTOS**
2. **ESTOQUE** 
3. **PEDIDOS**

**Como criar as abas:**
1. Clique no botão "+" ao lado das abas existentes
2. Digite o nome da aba
3. Pressione Enter
4. Repita para as 3 abas

**📸 Visual:**
```
[Página1] [+]  →  [PRODUTOS] [ESTOQUE] [PEDIDOS] [+]
```

---

### 📦 PASSO 3: PREENCHER ABA PRODUTOS

1. Clique na aba **PRODUTOS**
2. Selecione a célula **A1** (canto superior esquerdo)
3. Copie os dados abaixo:

```
id	nome	preco	estoque	categoria
1	Vinho Tinto Merlot	89.90	15	Vinhos
2	Cerveja Artesanal IPA	12.90	48	Cervejas
3	Whisky Escocês 12 Anos	189.90	8	Whisky
4	Vodka Premium	79.90	25	Vodka
5	Gin Tônico Premium	45.90	32	Gin
6	Champanhe Francês	159.90	12	Espumantes
7	Cachaça Premium	35.90	40	Cachaça
8	Vinho Branco Sauvignon Blanc	67.90	18	Vinhos
```

4. Cole na célula A1
5. Os dados se organizarão em colunas automaticamente

**📸 Como deve ficar:**
```
| A | B                    | C      | D  | E          |
|---|---------------------|--------|----|------------|
| 1 | Vinho Tinto Merlot  | 89.90  | 15 | Vinhos     |
| 2 | Cerveja Artesanal IPA| 12.90  | 48 | Cervejas   |
```

---

### 📊 PASSO 4: PREENCHER ABA ESTOQUE

1. Clique na aba **ESTOQUE**
2. Selecione a célula **A1**
3. Copie os dados abaixo:

```
id	nome	estoque_atual	ultima_atualizacao
1	Vinho Tinto Merlot	15	25/01/2024 20:30:00
2	Cerveja Artesanal IPA	48	25/01/2024 20:30:00
3	Whisky Escocês 12 Anos	8	25/01/2024 20:30:00
4	Vodka Premium	25	25/01/2024 20:30:00
5	Gin Tônico Premium	32	25/01/2024 20:30:00
6	Champanhe Francês	12	25/01/2024 20:30:00
7	Cachaça Premium	40	25/01/2024 20:30:00
8	Vinho Branco Sauvignon Blanc	18	25/01/2024 20:30:00
```

4. Cole na célula A1

---

### 🛒 PASSO 5: PREENCHER ABA PEDIDOS

1. Clique na aba **PEDIDOS**
2. Selecione a célula **A1**
3. Copie apenas o cabeçalho:

```
pedido_id	data	cliente	telefone	total	status
```

4. Cole na célula A1
5. **Deixe o resto da aba vazia** (os pedidos serão adicionados automaticamente)

---

### 🔐 PASSO 6: VERIFICAR COMPARTILHAMENTO

1. Clique no botão **"Compartilhar"** (canto superior direito)
2. Verifique se o email aparece: `patas-e-copos-adega@patas-e-copos-adega.iam.gserviceaccount.com`
3. Confirme que a permissão está como **"Editor"**

**Se o email não estiver lá:**
1. Clique em "Adicionar pessoas e grupos"
2. Digite: `patas-e-copos-adega@patas-e-copos-adega.iam.gserviceaccount.com`
3. Selecione "Editor"
4. Clique "Enviar"

---

### ✅ PASSO 7: VERIFICAÇÃO FINAL

**Verifique se tudo está correto:**

✅ **Aba PRODUTOS:** 9 linhas (1 cabeçalho + 8 produtos)  
✅ **Aba ESTOQUE:** 9 linhas (1 cabeçalho + 8 produtos)  
✅ **Aba PEDIDOS:** 1 linha (apenas cabeçalho)  
✅ **Nomes das colunas:** Exatamente como mostrados  
✅ **Email com acesso:** patas-e-copos-adega@patas-e-copos-adega.iam.gserviceaccount.com  
✅ **Permissão:** Editor  

---

## 🌐 PASSO 8: TESTAR NO SITE

1. Abra seu site: http://localhost:5090
2. Os produtos devem aparecer na tela
3. Tente adicionar produtos ao carrinho
4. Se tudo funcionar, **parabéns! Seu sistema está online!**

---

## ⚠️ PROBLEMAS COMUNS E SOLUÇÕES

### ❌ "Os produtos não aparecem no site"
**Causa:** Erro nos nomes das colunas  
**Solução:** Verifique se estão EXATAMENTE como no guia:
- `id` (não `ID` ou `Id`)
- `nome` (não `Nome`)
- `preco` (não `preço`)
- `estoque` (não `Estoque`)
- `categoria` (não `Categoria`)

### ❌ "Preço com erro"
**Causa:** Usou vírgula instead of ponto  
**Solução:** Mude `12,90` para `12.90`

### ❌ "Erro de permissão"
**Causa:** Email não tem acesso  
**Solução:** Adicione o email como "Editor" novamente

### ❌ "Site continua com dados mock"
**Causa:** API não conseguiu conectar  
**Solução:** Recarregue o site (Ctrl+F5)

---

## 🎉 RESULTADO ESPERADO

Após seguir todos os passos:

✅ **Site mostra produtos reais da planilha**  
✅ **Estoque atualiza automaticamente**  
✅ **Pedidos salvos na aba PEDIDOS**  
✅ **Sistema 100% funcional**  
✅ **Sem chamadas de suporte por erro de planilha**  

---

## 📱 MANUTENÇÃO DIÁRIA (5 minutos)

### **Todo dia:**
1. Abra a aba **ESTOQUE**
2. Verifique produtos com estoque baixo (menos de 10)
3. Atualize se necessário

### **Toda semana:**
1. Abra a aba **PEDIDOS**
2. Verifique se todos os pedidos foram entregues
3. Atualize status se necessário

---

## 🆘 PRECISA DE AJUDA?

Se algo der errado:

1. **Verifique este guia novamente**
2. **Confirme os nomes das colunas**
3. **Verifique o compartilhamento**
4. **Recarregue o site**

**Se ainda não funcionar:** 
- O problema pode estar na configuração da API
- Entre em contato com suporte técnico

---

## 🏆 RESUMO RÁPIDO

1. ✅ Abrir planilha: https://docs.google.com/spreadsheets/d/1OeL-dWEGQvntk9tkjyR3t_dkmvK_RSODrq_N9GnCT0Q
2. ✅ Criar abas: PRODUTOS, ESTOQUE, PEDIDOS
3. ✅ Copiar e colar os dados em cada aba
4. ✅ Verificar compartilhamento do email
5. ✅ Testar no site: http://localhost:5090

**🚀 Em 5 minutos sua planilha estará funcionando!**

---

**💡 Dica Final:** Mantenha simples! Quanto mais complicada, mais problemas. Esta estrutura foi testada para evitar 99% das chamadas de suporte.

**🐾🍷 Patas e Copos Adega - Sua adega na madrugada!**
