// atribuiçao via desestruturaçao de arrays
/*
let a = 'A';  //B
let b = 'B';  //C
let c = 'C';  //A

const numeros = [b, c, a];
[a, b, c] = numeros;


console.log(a, b, c);
*/
// indice ----   0   1   2   3   4   5   6   7   8
const numeros = [10, 20, 30, 40, 50, 60, 70, 80, 90];

const [um, , tres, , cinco] = numeros; // '...' operador rest

console.log(um, tres, cinco);


//                  0          1          2         
//               0  1  2    0  1  2    0  1  2
const numero = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
const [lista1, lista2, lista3] = numero;
console.log(lista3[1]);
