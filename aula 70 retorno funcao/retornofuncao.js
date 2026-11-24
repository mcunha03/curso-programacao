// return -- retorna um valor -- termina a funcao 

function soma(a, b) {
    return a + b;
}

function criaPessoa(nome, sobrenome) {
    return {nome: nome, sobrenome: sobrenome};
}

const p1 = criaPessoa('Mateus', 'Cunha');
const p2 = {
    nome: 'Mateus',
    sobrenome: 'Cunha'
};

console.log(typeof p1);
console.log(typeof p2);

console.log('----')

function falaFrase (comeco) {
    function falaResto (resto) {
        return comeco + ' ' + resto; 
    }
    return falaResto;
}

const olaMundo = falaFrase('bom dia')
console.log(olaMundo('boa tarde'));

console.log('----')


function criaMultiplicador(multiplicador) {
    return function(n) {
        return n * multiplicador
    };
}

const duplica = criaMultiplicador(2);
const triplica = criaMultiplicador(3);

console.log(duplica(2));
console.log(triplica(2));

