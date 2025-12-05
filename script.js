document.addEventListener('DOMContentLoaded', () => {
    // Simulação de uma lista de produtos que viria de um banco de dados
    const produtos = [
        {
            id: 1,
            nome: 'Item 1',
            preco: 259.90,
            imagem: 'https://via.placeholder.com/300x300/F0E6F2/333?text=Item+1' // Imagem de exemplo
        },
        {
            id: 2,
            nome: 'Item 2',
            preco: 320.00,
            imagem: 'https://via.placeholder.com/300x300/E6F0F2/333?text=Item+2'
        },
        {
            id: 3,
            nome: 'Item 3',
            preco: 289.50,
            imagem: 'https://via.placeholder.com/300x300/F2F0E6/333?text=Item+3'
        },
        {
            id: 4,
            nome: 'Item 4',
            preco: 389.90,
            imagem: 'https://via.placeholder.com/300x300/E6E6F2/333?text=Item+4'
        }
    ];

    const listaProdutosEl = document.getElementById('lista-produtos');
    const cartCountEl = document.getElementById('cart-count');

    // 1. Carrega o carrinho do localStorage ou começa um novo array vazio
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    // Função para renderizar os produtos na tela
    function renderizarProdutos() {
        produtos.forEach(produto => {
            const card = document.createElement('div');
            card.className = 'produto-card';
            card.innerHTML = `
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p>R$ ${produto.preco.toFixed(2).replace('.', ',')}</p>
                <button data-id="${produto.id}">Adicionar ao Carrinho</button>
            `;
            listaProdutosEl.appendChild(card);
        });
    }

    // 2. Função para salvar o carrinho no localStorage
    function salvarCarrinho() {
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
    }

    // 3. Função para atualizar o número no ícone do carrinho
    function atualizarContadorCarrinho() {
        // Soma a quantidade de todos os itens no carrinho
        const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
        cartCountEl.textContent = totalItens;
    }

    // 4. Função para adicionar um produto ao carrinho
    function adicionarAoCarrinho(produtoId) {
        // Verifica se o item já está no carrinho
        const itemExistente = carrinho.find(item => item.id === produtoId);

        if (itemExistente) {
            // Se já existe, apenas aumenta a quantidade
            itemExistente.quantidade++;
        } else {
            // Se não existe, encontra o produto e o adiciona com quantidade 1
            const produtoAdicionado = produtos.find(p => p.id === produtoId);
            if (produtoAdicionado) {
                carrinho.push({ ...produtoAdicionado, quantidade: 1 });
            }
        }

        console.log('Carrinho atual:', carrinho);
        salvarCarrinho();
        atualizarContadorCarrinho();
    }

    // 5. Adiciona um "ouvinte" de cliques na lista de produtos
    listaProdutosEl.addEventListener('click', (event) => {
        // Verifica se o que foi clicado é um botão
        if (event.target.tagName === 'BUTTON') {
            const produtoId = parseInt(event.target.dataset.id); // Pega o ID do produto do botão
            adicionarAoCarrinho(produtoId);
        }
    });

    renderizarProdutos();
    atualizarContadorCarrinho(); // Atualiza o contador ao carregar a página
});