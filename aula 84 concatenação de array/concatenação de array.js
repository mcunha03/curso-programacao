// concatenação de arrays

const nums1 = [1, 2, 3];
const nums2 = [4, 5, 6];
const junto = nums1.concat(nums2, [7, 8, 9]); // concatena o que ja existe e da pra adicionar novos elementos na declaração

console.log(junto);

console.log('-------');

const a1 = [1, 2, 3];
const a2 = [4, 5, 6];

const a3 = [...a1, 'mateus', ...a2, ...[7, 8, 9]]; // o operador spread ... tambem serve para concatenar
console.log(a3);       // nessse caso tambem podemos declarar e adicionar novos elementos na declaração 