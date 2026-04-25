# 🐾🍷 Patas e Copos Adega

**Sua adega na madrugada 🌙**

Uma aplicação web completa e escalável para delivery de bebidas, com arquitetura preparada para integração com Google Sheets API.

## 🚀 Visão Geral

Este projeto é um MVP escalável de sistema de pedidos + estoque conectado ao Google Sheets, funcionando como um mini iFood para a adega.

### ✨ Funcionalidades

- **🛍️ Vitrine de Produtos**: Exibição dinâmica com busca e filtros
- **🛒 Carrinho de Compras**: Sistema completo com gerenciamento de itens
- **📱 Integração WhatsApp**: Finalização de pedidos via WhatsApp
- **📊 Painel Admin**: Gestão de estoque (Ctrl+Shift+A)
- **🔌 API Google Sheets**: Preparado para integração real
- **📱 Design Responsivo**: Mobile-first com tema noturno premium

## 🏗️ Arquitetura

```
patasecoposAdega/
├── index.html              # Página principal
├── styles.css              # Estilos com tema noturno
├── app.js                  # Aplicação principal
├── services/
│   └── api.js              # Camada de API (Google Sheets)
└── modules/
    ├── products.js         # Gestão de produtos
    ├── cart.js            # Carrinho de compras
    └── ui.js              # Interface do usuário
```

### 🧩 Módulos

- **ApiService**: Comunicação com Google Sheets API (mock/real)
- **ProductsModule**: Gestão de produtos, busca, filtros e estoque
- **CartModule**: Carrinho, validação e checkout
- **UIModule**: Renderização, animações e interações

## 🎨 Design

- **Tema**: Noite urbana / adega premium
- **Cores**: Preto, vinho, roxo escuro, dourado suave
- **Tipografia**: Inter (Google Fonts)
- **Layout**: Grid responsivo com cards animados

## 🔧 Configuração

### Modo Desenvolvimento (Mock)

O aplicativo já funciona com dados mockados. Basta abrir `index.html` no navegador.

### Integração Google Sheets API

1. **Criar Projeto Google Cloud**
   ```bash
   # Acesse: https://console.cloud.google.com/
   # Crie novo projeto ou use existente
   ```

2. **Habilitar Google Sheets API**
   - Vá para "APIs & Services" > "Library"
   - Busque "Google Sheets API"
   - Clique em "Enable"

3. **Criar Credenciais**
   - Vá para "APIs & Services" > "Credentials"
   - Crie "API Key"
   - Restrinja a API Key para Google Sheets API apenas

4. **Configurar Google Sheets**
   ```bash
   # Crie uma planilha com as seguintes abas:
   # - Products: id, name, price, stock, category, description, image
   # - Orders: orderId, timestamp, customerName, customerPhone, total, items, status
   # - Stock: id, name, stock, category, lastUpdated
   ```

5. **Configurar Aplicação**
   ```javascript
   // Em app.js, atualize a configuração:
   window.app.switchToRealAPI('SUA_API_KEY', 'SUA_SPREADSHEET_ID');
   ```

## 📱 Como Usar

### Funcionalidades Principais

1. **Buscar Produtos**: Use a barra de busca ou Ctrl+K
2. **Filtrar por Categoria**: Clique nos filtros de categoria
3. **Ordenar**: Use os controles de ordenação
4. **Adicionar ao Carrinho**: Clique em "🛒 Adicionar"
5. **Ver Carrinho**: Clique no ícone do carrinho
6. **Finalizar Pedido**: "Finalizar Pedido no WhatsApp"

### Atalhos de Teclado

- `Ctrl+K`: Focar busca
- `Escape`: Fechar carrinho/painéis
- `Ctrl+Shift+A`: Abrir painel admin

### Painel Admin

- Acesso via botão "⚙️ Admin" ou Ctrl+Shift+A
- Visualização de estoque em tempo real
- Exportação de dados

## 🛠️ Desenvolvimento

### Estrutura de Dados

#### Produto
```javascript
{
  id: 1,
  name: "Vinho Tinto Merlot",
  price: 89.90,
  stock: 15,
  category: "Vinhos",
  description: "Vinho tinto encorpado...",
  image: "🍷"
}
```

#### Pedido
```javascript
{
  orderId: "ORDER_1234567890",
  customerName: "João Silva",
  customerPhone: "11999999999",
  items: [...],
  total: 156.80,
  status: "pending",
  timestamp: "2024-01-15T20:30:00Z"
}
```

### Event System

A aplicação usa um sistema de eventos para comunicação entre módulos:

```javascript
// Exemplo de evento
productsModule.on('products:loaded', (data) => {
  console.log('Products loaded:', data.products);
});
```

### Debug Mode

O modo debug está habilitado por desenvolvimento:

```javascript
// Funções disponíveis no console
window.debug.getStatus();     // Status da aplicação
window.debug.exportData();    // Exportar dados
window.debug.runTests();      // Rodar testes
window.debug.switchToRealAPI(apiKey, spreadsheetId);
```

## 📊 Google Sheets Setup

### Planilha Products

| id | name | price | stock | category | description | image |
|----|------|-------|-------|----------|-------------|-------|
| 1 | Vinho Tinto Merlot | 89.90 | 15 | Vinhos | Vinho tinto... | 🍷 |
| 2 | Cerveja Artesanal IPA | 12.90 | 48 | Cervejas | IPA com notas... | 🍺 |

### Planilha Orders

| orderId | timestamp | customerName | customerPhone | total | items | status |
|---------|-----------|--------------|---------------|-------|-------|--------|
| ORDER_123 | 2024-01-15T20:30:00Z | João Silva | 11999999999 | 156.80 | [...] | pending |

### Planilha Stock

| id | name | stock | category | lastUpdated |
|----|------|-------|----------|-------------|
| 1 | Vinho Tinto Merlot | 15 | Vinhos | 2024-01-15T20:30:00Z |

## 🚀 Deploy

### GitHub Pages

```bash
# 1. Faça upload do projeto para GitHub
# 2. Vá para Settings > Pages
# 3. Selecione branch main e pasta /root
# 4. O site estará disponível em minutes
```

### Netlify/Vercel

```bash
# Arraste a pasta do projeto para a interface
# Ou conecte seu repositório GitHub
```

## 📱 Contato da Adega

- **📱 WhatsApp**: (11) 96719-7390
- **📷 Instagram**: @patascopos_adega
- **🕐 Funcionamento**: Segunda a Sábado, 18h - 4h
- **📍 Entrega**: Delivery rápido (Em breve loja física)

## 🔮 Roadmap

- [ ] Pagamentos online
- [ ] Sistema de avaliação
- [ ] Programa de fidelidade
- [ ] App mobile (PWA)
- [ ] Integração com delivery apps
- [ ] Sistema de indicações

## 📝 Licença

MIT License - Copyright (c) 2024 Patas e Copos Adega

---

**🐾🍷 Feito com amor para a Patas e Copos Adega! 🌙**
