const pessoa = {
    nome: 'Mateus',
    sobrenome: 'Kioshi',
    idade: 23,
    endereco: {
        rua: 'Fernando Simonsen',
        numero: 190
    }
};

const { nome, sobrenome, endereco: {rua, numero} } = pessoa;
console.log(rua, numero);
