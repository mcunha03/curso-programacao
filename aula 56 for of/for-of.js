/*  usos de cada "for"
for classico - geralmente com iteraveis (arrays ou strings)
for in - retorna o indice ou chave (string, array ou objetos)
for of - retorna o valor em si (iteraveis - arrays ou strings)
*/

const nome = ['Mateus', 'Cunha'];

for (let i = 0; i < nome.length; i++) {
    console.log(nome[i]);
}

console.log('------');

for (let i in nome) {
    console.log(nome[i]);
}

console.log('------');

for (let valor of nome) {
    console.log(valor);
}

console.log('------');

nome.forEach(function(valor, indice) {
    console.log(valor, indice);
})

console.log('------');

const pessoa = {
    nome: 'Mateus',
    sobrenome: 'Cunha'
};

for (let chave in pessoa) {              // for of nao da pra usar com objetos, pois nao sao iteraveis.
    console.log(chave, pessoa[chave]);
}     //"referencia" ,  valor do objeto 

console.log('------');



