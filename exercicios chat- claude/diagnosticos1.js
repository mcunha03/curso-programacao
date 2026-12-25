/*Quero que você tente desenvolver um código que:
1. Percorra todos os alunos.
2. Mostre o nome de cada aluno.
3. Informe se ele está aprovado ou reprovado.
4. Considere aprovado quem tiver nota igual ou superior a 7.
*/

const alunos = [
    { nome: "João", idade: 17, nota: 8 },
    { nome: "Maria", idade: 20, nota: 6 },
    { nome: "Pedro", idade: 16, nota: 4 },
    { nome: "Ana", idade: 22, nota: 9 }
];


alunos.forEach((valor) => {
    confereNota(valor);       
})

function confereNota(valor) {
     if (valor.nota >= 7) {
         console.log(valor.nome, 'Aprovado!')
     } else {
         console.log(valor.nome, 'Reprovado.')
     };
} 

// eu tinha deixado a function dentro do forEach, mas isso faz que a funçao seja criada novamente a cada
// iteraçao do array, se deixo ela fora e so chamo ela no forEach fica melhor o codigo 

console.log('-----------');

/*
Agora quero que você faça uma pequena modificação.

Utilize o mesmo array de alunos, mas desenvolva um código que:
1. Percorra todos os alunos.
2. Mostre somente os alunos aprovados.
3. Mostre o nome e a nota de cada aprovado.
4. Não mostre os reprovados.
*/

function apenasAprovados (aluno) {
    if (aluno.nota >= 7) {
        console.log(aluno.nome, 'sua nota foi:', aluno.nota, 'você foi Aprovado!')
    } return;
}

alunos.forEach(aluno => {
    apenasAprovados(aluno);
})

console.log('-----------');

/*
Agora quero que você faça três pequenas tarefas usando o mesmo array:
1. Crie um array chamado aprovados, contendo somente alunos com nota maior ou igual a 7.
2. Crie outro chamado reprovados, contendo somente alunos com nota menor que 7.
3. Mostre os dois arrays no console.
Regras:
- Utilize filter.
- Não crie funções separadas.
- Utilize arrow functions diretamente nos métodos.
*/

const aprovados = alunos.filter(aluno => aluno.nota >= 7);
console.log(aprovados);

const reprovados = alunos.filter(aluno => aluno.nota < 7);
console.log(reprovados);


console.log('-----------');


/*
Quero que você crie um novo array chamado nomes, contendo somente os nomes dos alunos.

O resultado deverá ser:
["João", "Maria", "Pedro", "Ana"]

Antes de escrever o código, pense:
1. Qual método utilizamos quando queremos criar um novo array?
2. Qual propriedade do objeto contém a informação que queremos?
3. O que devemos retornar em cada repetição?
Não precisa responder às três perguntas separadamente. Tente escrever o código e, se tiver dificuldade, explique onde travou.
*/

const nomes = alunos.map(aluno => aluno.nome);
console.log(nomes);


console.log('-----------');


/*
1. Utilize filter para selecionar os aprovados.
2. Utilize map para extrair os nomes.
3. Armazene o resultado em uma constante chamada nomesAprovados.
Não vou mostrar a estrutura do código ainda, porque quero observar como você conecta os dois métodos.
Uma pergunta para orientar seu raciocínio:
Qual operação precisa acontecer primeiro: selecionar os alunos aprovados ou extrair os nomes?
*/

const nomesAprovados = aprovados.map(aluno => aluno.nome);
console.log(nomesAprovados);

/* podia ter sido feito da seguinte maneira ligando os metodos tambem
const nomesAprovados = alunos
    .filter(aluno => aluno.nota >= 7)
    .map(aluno => aluno.nome);

console.log(nomesAprovados);
*/

console.log('-----------');


/*

*/