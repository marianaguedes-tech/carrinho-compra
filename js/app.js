
limpar();

//Função para adicionar produtos ao carrinho
function adicionar() {
    //Recuperando os elementos do HTML
    let produto = document.getElementById('produto').value;
    let quantidade = document.getElementById('quantidade').value;
    let listaProdutos = document.getElementById('lista-produtos');
    let valorTotal = document.getElementById('valor-total');

    //Validando a quantidade
    if (isNaN(quantidade) || quantidade <= 0) {
        alert('Informe uma quantidade valida!');
        return;
    }

    //Separando o nome e o preço do produto
    let nomeProduto = produto.split('-')[0];
    let precoProduto = parseFloat(produto.split('R$')[1]);

    //Calculando o valor do produto
    let precoTotal = precoProduto * quantidade;

    //Adicionando o produto à lista
    listaProdutos.innerHTML += `<section class="carrinho__produtos__produto">
    <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${precoProduto}</span>
    </section>`;

    //Atualizando o valor total
    let valorAtual = parseFloat(valorTotal.textContent.replace('R$', ''));
    valorTotal.textContent = `R$${valorAtual + precoTotal}`;

    //Limpando o campo de quantidade
    document.getElementById('quantidade').value = '';

}


//Função para limpar o carrinho
function limpar() {
    //Recuperando os elementos
    let listaProdutos = document.getElementById('lista-produtos');
    let valorTotal = document.getElementById('valor-total');

    //Removendo todos os produtos
    listaProdutos.innerHTML = '';

    //Zerando o valor total
    valorTotal.innerHTML = 'R$0';

    //Limpando a quantidade
    document.getElementById('quantidade').value = '';
}