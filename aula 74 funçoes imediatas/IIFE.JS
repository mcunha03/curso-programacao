// IIFE = immedialy invoked function expression 
// nao toca o escopo global, geralmente usada para deixar o codigo organizado

(function(){
    const nome = 'mateus';
    console.log(nome);
})();

(function(idade, peso, altura){ // podemos trabalhar o codigo como se estivesse no escopo global
                                // seja criando funções ou variaveis, que vai funcionar normal  
    const sobrenome = "cunha";  // e nao toca o escopo global 
    function criaNome(nome){
        return nome + ' ' + sobrenome;
    }

    function falaNome(){
        console.log(criaNome('kioshi'));
    }

    falaNome();
    console.log(idade, peso, altura);

})(23, 79, 1.83);

// nao sei se isso realmente é usado!