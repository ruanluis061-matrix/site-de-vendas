document.addEventListener('DOMContentLoaded', () => {
    const itensCarrinhoEl = document.getElementById('itens-carrinho');
    const totalCarrinhoEl = document.getElementById('total-carrinho');
    const cartCountEl = document.getElementById('cart-count');

    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    function salvarCarrinho() {
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
    }

    function renderizarCarrinho() {
        // Limpa a visualização atual do carrinho
        itensCarrinhoEl.innerHTML = '';

        if (carrinho.length === 0) {
            itensCarrinhoEl.innerHTML = '<p>Seu carrinho está vazio.</p>';
            atualizarTotal();
            atualizarContadorCarrinho();
            return;
        }

        carrinho.forEach(item => {
            const itemCarrinhoDiv = document.createElement('div');
            itemCarrinhoDiv.className = 'carrinho-item';
            itemCarrinhoDiv.innerHTML = `
                <img src="${item.imagem}" alt="${item.nome}" class="carrinho-item-img">
                <div class="carrinho-item-info">
                    <h4>${item.nome}</h4>
                    <p>R$ ${item.preco.toFixed(2).replace('.', ',')}</p>
                </div>
                <div class="carrinho-item-qtde">
                    <button class="btn-qtde" data-id="${item.id}" data-action="decrease">-</button>
                    <span>${item.quantidade}</span>
                    <button class="btn-qtde" data-id="${item.id}" data-action="increase">+</button>
                </div>
                <button class="btn-remover" data-id="${item.id}">Remover</button>
            `;
            itensCarrinhoEl.appendChild(itemCarrinhoDiv);
        });

        atualizarTotal();
        atualizarContadorCarrinho();
    }

    function atualizarTotal() {
        const valorTotal = carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);
        totalCarrinhoEl.textContent = `R$ ${valorTotal.toFixed(2).replace('.', ',')}`;
    }

    function atualizarContadorCarrinho() {
        const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
        cartCountEl.textContent = totalItens;
    }

    function modificarQuantidade(produtoId, acao) {
        const item = carrinho.find(i => i.id === produtoId);
        if (!item) return;

        if (acao === 'increase') {
            item.quantidade++;
        } else if (acao === 'decrease') {
            item.quantidade--;
            if (item.quantidade <= 0) {
                // Se a quantidade for 0 ou menos, remove o item
                removerItem(produtoId);
                return; // Sai da função para não salvar e renderizar duas vezes
            }
        }

        salvarCarrinho();
        renderizarCarrinho();
    }

    function removerItem(produtoId) {
        carrinho = carrinho.filter(item => item.id !== produtoId);
        salvarCarrinho();
        renderizarCarrinho();
    }

    // "Ouvinte" de eventos para os botões na página do carrinho
    itensCarrinhoEl.addEventListener('click', (event) => {
        const target = event.target;
        const produtoId = parseInt(target.dataset.id);

        if (target.classList.contains('btn-qtde')) {
            const acao = target.dataset.action;
            modificarQuantidade(produtoId, acao);
        }

        if (target.classList.contains('btn-remover')) {
            removerItem(produtoId);
        }
    });

    // Renderiza o carrinho assim que a página carrega
    renderizarCarrinho();
});