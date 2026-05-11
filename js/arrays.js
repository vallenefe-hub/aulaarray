const itensRemovidos = [];

const carrinho = ['Notebook', 'Teclado', 'Mouse', 'Monitor', 'Celular'];
console.log(carrinho);
console.table(carrinho);



// inserir um novo valor no início do array
carrinho.unshift("Tablet");
console.table(carrinho); 

// excluir o primeiro valor do array - CUIDADO
itensRemovidos.push(carrinho.shift());
console.table(carrinho); 

// inserir um novo valor no final do array
carrinho.push('Tablet');
console.table(carrinho); 

// excluir o ultimo valor do array - CUIDADO
itensRemovidos.push(carrinho.pop());
console.table(carrinho); 

// excluir dois produtos partindo do indice 1 

carrinho.splice(1,2);
console.table(carrinho); 

// inserir dois produtos partindo do índice 1
carrinho.splice(1,0, 'Teclado', 'Mouse', 'TV', 'Projetor', 'Microfone');
console.table(carrinho);

// excluir o quarto item 
itensRemovidos.push(carrinho.splice(4,1).join());
console.table(carrinho);

// excluídos do carrinho
console.table(itensRemovidos);

console.log(itensRemovidos[2]);
itensRemovidos[2] = 'abcde';
console.log(itensRemovidos);


// ordenando o array
carrinho.sort();

// montando a lista com o array carrinho
const idCarrinho = document.querySelector('#carrinho');

carrinho.forEach(item => {
    idCarrinho.innerHTML += `
    <li> ${item}</li>
    `
});

// carrinho de itens excluídos no html
const idExcluído = document.querySelector('#Excluido');

itensRemovidos .forEach(item => {
    idExcluído.innerHTML += `
    <li>  ${item}</li>
    `
});


// total de itens no carrinho e excluidos

document.querySelector("#itensTotal").textContent = `Total de Itens: ${carrinho.length}`;


