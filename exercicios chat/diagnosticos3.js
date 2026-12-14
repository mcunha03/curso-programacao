// parte final dos diagnosticos do chat para montar o plano de estudos 

const movimentacoes = [
    { descricao: "Salário", categoria: "Receita", valor: 4000 },
    { descricao: "Aluguel", categoria: "Moradia", valor: 1200 },
    { descricao: "Mercado", categoria: "Alimentação", valor: 600 },
    { descricao: "Freelance", categoria: "Receita", valor: 800 },
    { descricao: "Restaurante", categoria: "Alimentação", valor: 150 },
    { descricao: "Internet", categoria: "Moradia", valor: 100 }
];

/*
O que quero avaliar
- Se consegue identificar e acessar propriedades de objetos.
- Se consegue verificar se uma propriedade já existe no acumulador.
- Se consegue atualizar dinamicamente um objeto.
- Se consegue utilizar reduce() para agrupar informações.
Não vou fornecer a estrutura da solução desta vez.
Resultado esperado:
{
    Receita: 4800,
    Moradia: 1300,
    Alimentação: 750
}
*/

const valoresSeparados = movimentacoes.reduce((acumulador, valor) => {
    return {
        receita: acumulador.receita + (valor.categoria === 'Receita' ? valor.valor : 0),
        moradia: acumulador.moradia + (valor.categoria === 'Moradia' ? valor.valor: 0),
        alimentacao: acumulador.alimentacao + (valor.categoria ==='Alimentação' ? valor.valor: 0)

    }
}, {
    receita: 0,
    moradia: 0,
    alimentacao: 0,
})
console.log(valoresSeparados);
// nao tinha conseguido resolver sozinho, o chat me lembrou da existencia da funções ternarias
// nao lembrava delas e tambem nbao sabia que poderia usar nesse caso, 
// logo preciso ver mais afundo as funções ternarias, assim como muitas outras e fazer masi exercicios para fixar melhor todas elas
// criar projetos que vao me forçar a conhecer e gravar novos usos das variaveis que ja conheco povavelmente vai ser o melhor caminho


console.log('------------------')


/*
Criar uma função chamada avaliarAluno que receba um aluno como parâmetro e determine sua situação.
Regras:
1. Nota igual ou superior a 7: aprovado.
2. Nota inferior a 7: reprovado.
3. Mais de 5 faltas: situação especial, independentemente da nota.
4. Alunos menores de 18 anos devem receber a indicação adicional "Necessita responsável".
Resultado esperado
Para cada aluno, queremos uma mensagem semelhante a:
João: Aprovado
Maria: Aprovado
Pedro: Reprovado - Excesso de faltas | Necessita responsável
Ana: Reprovado
O que quero avaliar
- Criação e chamada de funções.
- Utilização de parâmetros.
- Condicionais combinadas (if, else if, else).
- Escopo de variáveis.
- Capacidade de percorrer arrays e integrar conceitos.
Sua tarefa: escreva a função e depois utilize um loop ou forEach() para executá-la para todos os alunos.
*/

const alunos = [
    { nome: "João", idade: 17, faltas: 2, nota: 8 },
    { nome: "Maria", idade: 20, faltas: 6, nota: 9 },
    { nome: "Pedro", idade: 16, faltas: 8, nota: 5 },
    { nome: "Ana", idade: 22, faltas: 1, nota: 6 }
];


alunos.forEach(aluno => avaliaAluno(aluno));

function avaliaAluno(aluno) {
    
    if (aluno.nota < 7 && aluno.faltas > 5 && aluno.idade < 18) {
        console.log(aluno.nome, 'Reprovado. - Excesso de faltas - Necessita responsável')
    } else if(aluno.nota >=7 && aluno.faltas > 5 && aluno.idade < 18) {
        console.log(aluno.nome, 'Aprovado! - Excesso de faltas - Necessita responsável')
    } else if (aluno.nota < 7 && aluno.faltas < 5 && aluno.idade < 18) {
        console.log(aluno.nome, 'Reprovado. - Necessita responsável')
    }else if (aluno.nota < 7 && aluno.faltas > 5 && aluno.idade > 18) {
        console.log(aluno.nome, 'Reprovado. - Excesso de faltas')
    } else if(aluno.nota >= 7) {
        console.log(aluno.nome, 'Aprovado!')
    } else if (aluno.nota < 7) {
        console.log(aluno.nome, 'Reprovado.')
    }
}
/* acabei deixando faltar algumas informaçoes e nao fiz o codigo da melhor forma, deixei ele muito longo sem necessidade
 o correto seria: 
function avaliarAluno(aluno) {
    let mensagem = aluno.nota >= 7 ? 'Aprovado' : 'Reprovado';

    if (aluno.faltas > 5) {
        mensagem += ' - Excesso de faltas';
    }

    if (aluno.idade < 18) {
        mensagem += ' | Necessita responsável';
    }

    console.log(aluno.nome, mensagem);
}

eu nao lembrava essa forma de usar a variavel para construir a mensagem, sinceramente nem sabia que dava para fazer isso 
que alem de ler todas as informações necessarias é um codigo muito menor e muito mais eficiente
 */

console.log('-------------');

/*
Você deverá criar uma função chamada realizarOperacao que receba:
- O objeto da conta.
- O tipo de operação.
- O valor da operação.
A função deverá permitir três operações:

1. Depósito
- Acrescenta o valor ao saldo.
2. Saque
- Subtrai o valor do saldo.
- Não permite sacar um valor superior ao saldo disponível.
3. Consulta
- Apenas apresenta o saldo atual, sem modificá-lo.
Regras adicionais
- Não permitir operações em contas inativas.
- Não permitir valores iguais ou inferiores a zero.
- A função deve retornar uma mensagem informando o resultado da operação.
Exemplos de utilização
realizarOperacao(conta, "deposito", 500);
realizarOperacao(conta, "saque", 300);
realizarOperacao(conta, "consulta");

O que quero avaliar
- Acesso e alteração de propriedades de objetos.
- Diferença entre consultar e modificar propriedades.
- Parâmetros de funções.
- Condicionais.
- Retorno de valores com return.
*/

const conta = {
    titular: "Carlos",
    saldo: 2500,
    limite: 1000,
    ativa: true
};

function realizarOperacao (conta, operacao, valor) {

 if (operacao === "deposito") {
    console.log(conta.saldo += valor);
} else if (operacao === "saque") {
    console.log(conta.saldo -= valor);
} else if (operacao === "consulta") {
    console.log(conta.saldo);
}
}
realizarOperacao(conta, 'saque', 500);
/*
o exercicio teste acima nao foi finalizado por falta de conhecimento, para nao prolongar 
muito o diagnostico vamos simplesmente passar para o proximo e continuar a avaliaçao 
*/


console.log('---------------');

/*
- Identificar produtos com 5 unidades ou menos.
- Retornar somente os nomes desses produtos.
2. Quantidade total de unidades
- Somar todas as unidades disponíveis no estoque.
3. Valor total do estoque
- Calcular quanto vale todo o estoque.
- Para cada produto, multiplicar preco por estoque e somar os resultados.
4. Situação geral
- Se existir algum produto com estoque baixo, retornar "Atenção: estoque baixo".
- Caso contrário, retornar "Estoque OK".
Resultado esperado
A função deverá retornar um objeto semelhante a este:
{
    produtosComEstoqueBaixo: ["Notebook", "Teclado", "Headset"],
    quantidadeTotalUnidades: 38,
    valorTotalEstoque: 21010,
    situacaoGeral: "Atenção: estoque baixo"
}

Os valores acima são apenas ilustrativos; calcule os resultados corretos.
Como quero que você faça
- Crie a função.
- Utilize os dados recebidos como parâmetro.
- Organize o raciocínio para chegar às quatro informações.
- Retorne o objeto com os resultados.
- Você pode consultar suas anotações e usar os métodos que considerar adequados.
*/

const produtos = [
    { nome: "Notebook", preco: 3500, estoque: 5 },
    { nome: "Mouse", preco: 80, estoque: 20 },
    { nome: "Teclado", preco: 150, estoque: 3 },
    { nome: "Monitor", preco: 1200, estoque: 8 },
    { nome: "Headset", preco: 250, estoque: 2 }
];

produtos.forEach(relatorio => relatorioEstoque());

function relatorioEstoque (produto, preco, estoque, acumulador) {

    let total = acumulador += produtos.estoque;
    console.log(total);

    if (produto.estoque <= 5) {
        console.log(produto.nome); 
    } 

}