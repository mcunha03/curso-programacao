// filter , map e reduce são funções muito usadas em arrays map e reduce veremos nas proximas aulas

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const numerosFiltrados = numeros.filter(valor => valor > 5); // usa uma função de callback para filtrar os elementos do array

console.log(numerosFiltrados);

console.log('---------------------');

const pessoas = [
    {nome: 'mateus', idade: 20},
    {nome: 'caio', idade: 15},
    {nome: 'enzo', idade: 30},
    {nome: 'lucas', idade: 25},
];

const pessoasComNomeGrande = pessoas.filter(obj => obj.nome.length > 5); 
const pessoasComMaisDe18 = pessoas.filter(obj => obj.idade > 18);
const pessoasFinalS = pessoas.filter(obj => obj.nome.endsWith('s')); 

console.log(pessoasFinalS);