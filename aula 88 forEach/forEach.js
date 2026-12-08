// forEach - percorre cada elemento do array e executa uma função para cada um
// bem parecido com o for of

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let total = 0;

numeros.forEach(valor => {
    total += valor; // apenas uma simulação do reduce nesse caso, so para exemplificar 
})

console.log(total);