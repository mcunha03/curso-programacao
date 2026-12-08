// reduce array - mais utilizado para reduzir o tamanho do array, mas tem outras funcionalidades tambem 

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const total = numeros.reduce((acumulador, valor) => acumulador + valor, 0); // o 0 final define que o acumulador começa com o valor 0 
                                      // se nao definirmos o valor do acumulador como 0 no começo alguns resultados podem dar errado 
console.log(total);


console.log('---------------------');

const pessoas = [
    {nome: 'mateus', idade: 20},
    {nome: 'caio', idade: 15},
    {nome: 'enzo', idade: 30},
    {nome: 'lucas', idade: 25},
];

const maisVelha = pessoas.reduce((acumulador, valor) => {
    if (acumulador.idade > valor.idade) return acumulador;
    return valor;
// compara os valores de idade das variaveis, o que for maior ele retorna e continua as comaparações 
}, 0); 

console.log(maisVelha);