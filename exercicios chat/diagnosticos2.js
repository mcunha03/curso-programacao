const numeros = [10, 15, 20, 25, 30, 35, 40];

/*
Quero que você desenvolva um código que:
1. Selecione somente os números maiores que 20.
2. Multiplique cada número selecionado por 2.
3. Armazene o resultado em uma constante chamada resultado.
*/

const resultado = numeros
    .filter(numero => numero > 20)
    .map(numero => numero * 2);

console.log(resultado);


console.log('----------');


const produtos = [
    { nome: "Notebook", preco: 3500 },
    { nome: "Mouse", preco: 80 },
    { nome: "Teclado", preco: 150 },
    { nome: "Monitor", preco: 1200 },
];

/*
Quero que você desenvolva um código que:
1. Selecione somente os produtos com preço inferior a R$ 1.000.
2. Crie um novo array contendo somente os nomes desses produtos.
3. Exiba o resultado no console.
*/

const maisBaratos = produtos
    .filter(produto => produto.preco < 1000)
    .map(produto => produto.nome);

console.log(maisBaratos);



console.log('----------');

/*    ainda nao tinha visto find mas vou arriscar
Próxima etapa do diagnóstico: find
Agora imagine que precisamos localizar um produto específico pelo nome.

Utilizando o mesmo array produtos, quero que você:
1. Encontre o produto chamado "Monitor".
2. Armazene o resultado em uma constante chamada produtoEncontrado.
3. Exiba o resultado no console.
*/

const produtoEncontrado = produtos.find(produto => produto.nome === 'Monitor');
console.log(produtoEncontrado);



console.log('----------');


/*
Agora quero verificar se você entendeu a diferença entre find e filter.

Utilizando o array produtos, faça duas operações:
1. Utilize find para encontrar o primeiro produto com preço inferior a R$ 1.000.
2. Utilize filter para encontrar todos os produtos com preço inferior a R$ 1.000.
Armazene em duas constantes diferentes e mostre os resultados.
*/

const menosQue1000 = produtos.filter(produto => produto.preco < 1000);
console.log(menosQue1000);

const primeiroBarato = produtos.find(produto => produto.preco < 1000);
console.log(primeiroBarato);




console.log('----------');

/*
Queremos descobrir quanto custa o conjunto de produtos e armazenar o resultado em um objeto assim:
    {quantidade: 4,
    valorTotal: 4930}
Perceba a diferença: anteriormente, nosso acumulador guardava apenas um número. Agora, ele precisará guardar um objeto com duas informações.
Seu exercício
Tente construir esse resultado utilizando reduce().
Algumas orientações:
- O acumulador deverá começar como um objeto.
- A cada repetição, precisamos aumentar a quantidade de produtos.
- Também precisamos somar o preço do produto atual ao valor total.
*/




const resumo = produtos.reduce((acumulador, produto) => {
    return {
        quantidade: acumulador.quantidade + 1,
        valorTotal: acumulador.valorTotal + produto.preco, 
    };
    
}, {
    quantidade: 0,
    valorTotal: 0
});

console.log(resumo);

console.log('------------');

/*
Vamos montar um pequeno resumo de vendas usando reduce(), mas agora com três informações:
- Quantidade de vendas.
- Valor total vendido.
- Valor médio das vendas.
*/

const vendas = [
    { produto: "Notebook", valor: 3500 },
    { produto: "Mouse", valor: 80 },
    { produto: "Teclado", valor: 150 },
    { produto: "Monitor", valor: 1200 },
    { produto: "Headset", valor: 250 }
];

const numerosVendas = vendas.reduce((acumulador, venda) => {

    return {
       quantidadeVendas: acumulador.quantidadeVendas + 1,
       valorTotal: acumulador.valorTotal + venda.valor,
       mediaVendas: (acumulador.valorTotal + venda.valor) / (acumulador.quantidadeVendas + 1),
    }

}, {
    quantidadeVendas: 0,
    valorTotal: 0,
    mediaVendas: 0,
}) 

console.log(numerosVendas);

console.log('--------');

/*
O que cada propriedade representa:
- quantidadeProdutos: quantidade de produtos cadastrados.
- unidadesEmEstoque: soma de todas as unidades disponíveis.
- valorTotalEstoque: soma do preço de cada produto multiplicado pela quantidade em estoque.
Sua tarefa
Escreva o reduce() completo.

Desta vez, não vou indicar como deve ser o acumulador. Quero que você decida:
1. Qual será o valor inicial?
2. Quais propriedades o acumulador precisa ter?
3. Como cada propriedade será atualizada a cada iteração?
*/

const estoque = [
    { nome: "Notebook", preco: 3500, estoque: 5 },
    { nome: "Mouse", preco: 80, estoque: 20 },
    { nome: "Teclado", preco: 150, estoque: 10 },
    { nome: "Monitor", preco: 1200, estoque: 3 },
    { nome: "Headset", preco: 250, estoque: 8 }
];

const detalhesEstoque = estoque.reduce((acumulador, produto) => {

    return {
        quantidadeProdutos: acumulador.quantidadeProdutos + 1,
        unidadesEmEstoque: acumulador.unidadesEmEstoque + produto.estoque,
        valorTotalEstoque: acumulador.valorTotalEstoque + (produto.preco * produto.estoque),  
    }

}, {
    quantidadeProdutos: 0,
    unidadesEmEstoque: 0,
    valorTotalEstoque: 0
})

console.log(detalhesEstoque);


console.log('------------');

/*
Criar um relatório contendo somente as vendas pagas.

O resultado deverá ter esta estrutura:
{
    quantidadeVendas: 4,
    valorTotal: 6850,
    mediaVendas: 1712.5,
    vendedores: ["João", "Pedro", "Ana", "Maria"]
}

Regras
1. Considere somente as vendas com status "pago".
2. Conte quantas vendas foram realizadas.
3. Calcule o valor total das vendas.
4. Calcule a média das vendas.
5. Monte um array com os nomes dos vendedores que realizaram essas vendas.
Sua tarefa: resolver utilizando filter(), map() e reduce().
*/

const pagamentos = [
    { vendedor: "João", produto: "Notebook", valor: 3500, status: "pago" },
    { vendedor: "Maria", produto: "Mouse", valor: 80, status: "pendente" },
    { vendedor: "Pedro", produto: "Teclado", valor: 150, status: "pago" },
    { vendedor: "Ana", produto: "Monitor", valor: 1200, status: "pago" },
    { vendedor: "João", produto: "Headset", valor: 250, status: "pendente" },
    { vendedor: "Maria", produto: "Celular", valor: 2000, status: "pago" }
];

const pagamentosEfetuados = pagamentos
    .filter(efetuado => efetuado.status === 'pago')
    .reduce((acumulador, vendido)  => {
        return {
            quantidadeVendas: acumulador.quantidadeVendas + 1,
            valorTotal: acumulador.valorTotal + vendido.valor,
            mediaVendas: (acumulador.valorTotal + vendido.valor) / (acumulador.quantidadeVendas + 1),
            vendedores: acumulador.vendedores.concat(vendido.vendedor)
        }
    }, {
    quantidadeVendas: 0,
    valorTotal: 0,
    mediaVendas: 0,
    vendedores: [],
    });

    console.log(pagamentosEfetuados);