// array sao valores por referencia, ou seja, quando se altera um array,
// o valor original tambem é alterado


//const nomes = ['mateus', 'caio', 'enzo', 'lucas'];
const nomes = new Array('mateus', 'caio', 'enzo', 'lucas'); // tambem funciona mas e pouco usado
const novo = nomes; // nesse caso, o novo array é uma referencia do array original
novo.pop(); // vai alterar nos dois arrays, pois o novo array é uma referencia do array original 
nomes[2] = 'joão';
console.log(nomes);

const novo2 = [...nomes]; // nesse caso, o novo array é uma copia do array original
const removido = novo2.pop(); // o .pop apaga o ultimo elemento do array, mas "salva" o valor removido em uma variavel 
novo2.push('roberto'); // adiciona um novo elemento no array, muito usado 
console.log(novo2, removido);

const nome = 'mateus kioshi furuya da cunha';
const nome1 = nome.split(' '); // cria array a partir de uma string 
console.log(nome1);

const nome2 = nome1.join(' '); // cria uma string a partir de um array
console.log(nome2);