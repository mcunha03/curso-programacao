// constructor functions - funções construtoras 
// tambem cria objetos 
// na função construtora a forma de escrever é um pouco diferente, sempre iremos usar o new na frente do novo objeto 
// entao iremos criar o objeto começando com letra maiscula, pois quando iremos usar com o new na frente vai ficar melhor para lermos 
// funções construtoras sempre serao iniciadas com letra maiuscula


function Pessoa(nome, sobrenome) {
    
    const metodoInterno = () => {
// constantes criadas internamente nao sao possiveis acessar de fora.
    };
    
    this.nome = nome; // this podemos acessar de fora usand o metodo de ponto para chamar o objeto
    this.sobrenome = sobrenome;

    this.metodo = () => {
        console.log(this.nome + ': sou um metodo');
    };

}  // o return fica inplicito e nao tem necessidade de ser escrito

const p1 = new Pessoa('Mateus', 'Cunha'); // precisamos sempre usar o new para criarmos novos objetos usando a função construtora
const p2 = new Pessoa('Kioshi', 'Furuya');

console.log(p1.nome);
p2.metodo();