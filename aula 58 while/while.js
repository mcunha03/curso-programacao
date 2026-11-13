/*    nesse caso melhor usar o "for", usei apenas de exemplo.
const nome = 'Mateus';
let i = 0;

while (i < nome.length) {
    console.log(nome[i]);
    i++;
};
*/

function random (min, max){
    const r = Math.random() *(max - min) + min; 
    return Math.floor(r);
};

const min = 1;
const max = 50;
let rand = random(min, max);



while (rand !== 10) {    // primeiro checa a condição para depois executar o codigo
    rand = random(min, max);
    console.log(rand)
};

console.log("----");

do {                     // executa o codigo antes de checar a condição
    rand = random(min, max);
    console.log(rand);
} while (rand !== 10);
