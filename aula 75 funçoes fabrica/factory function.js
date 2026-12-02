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