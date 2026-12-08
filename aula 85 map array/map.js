// map array - em alguns pontos parecido com filter
// o map consegue alterar em mais aspectos o array, diferente do filter que so filtra  


const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 ,13];

const numerosEmDobro = numeros.map(valor => valor * 2); // como por exemplo duplicar e alterar todos os numeros do array 

console.log(numerosEmDobro);

console.log('---------------------');

const pessoas = [
    {nome: 'mateus', idade: 20},
    {nome: 'caio', idade: 15},
    {nome: 'enzo', idade: 30},
    {nome: 'lucas', idade: 25},
];

const nomes = pessoas.map(obj => obj.nome);
const idades = pessoas.map(obj => ({idade: obj.idade}));

const id = pessoas.map((obj, indice) => { 
    const newObj = {...obj}; // criamos um novo obj para nao alterarmos o obj original 
    newObj.id = indice + 1;  // mas poderia ser feito alterando o obj original, tambem da certo mas perdemos o obj original inicial 
    return newObj;
})


console.log(id);