// é uma funçao que cria e devolve objetos 

function criaPessoa(nome, sobrenome, altura, peso) {
    return {     // função dentro de objeto é chamado de metodo 
        nome,
        sobrenome,
        fala(assunto) {
            return `${nome} esta ${assunto}.`;
        },
        altura,
        peso,
        get imc() {  // deixa o imc como se fosse um objeto, finge ser um metodo, nao entendi direito mas é isso 
            const indice = this.peso / (this.altura ** 2); // o this é como se fosse uma forma de refenciar o codigo eu acho, tambem nao entendi direito ainda
            return indice.toFixed(2);
        }
    };
} 

const p1 = criaPessoa('mateus', 'cunha', 1.8, 79);
console.log (p1.fala('falando bom dia'));
console.log(p1.imc);
console.log(p1.sobrenome);

console.log('----');


// ainda é factory function normal, mas nesse exemplo usamos duas fabricas e mostramos como ligar uma na outra

function criarPessoa(nome) {
    return {
        nome, 
        falar() {
            console.log(nome + ' esta falando')
        },
    };
}

function criaProfessor (nome, materia) {
    const pessoa = criarPessoa(nome);  // puxa o objeto da primeria fabrica e deixa salvo na const 
    console.log("criando professor a partir de:", pessoa.nome);

    const falaOriginal = pessoa.falar;

    return {
        ...pessoa, // é usado para copiar as propriedades do objeto na segunda fabrica
        materia,
        falar() {  // substitui e redefine o objeto que foi copiado da outra fabrica
            falaOriginal();
            console.log(" e o assunto de hoje é " + materia);
        },

        ensinar() {
            console.log(pessoa.nome + " esta ensinando " + materia);
        },
    };
}

const sensei = criaProfessor("Mateus", "Judô");
sensei.falar();
sensei.ensinar();