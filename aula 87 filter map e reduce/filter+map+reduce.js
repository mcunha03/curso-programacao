// como unir filter + map + reduce em um unico array 

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const numerosAtualizados = numeros
    .filter(valor => valor % 2 === 0)
    .map(valor => valor * 2)
    .reduce((acumulador, valor) => acumulador + valor, 0);
// com essas funções pegamos a soma do dobro dos valores pares, com cada função fazendo uma parte especifica do processo 
// filter - filtra os valores pares
// map - multiplica os valores filtrados por 2
// reduce - soma todos os valores do array resultante do map

console.log(numerosAtualizados);
