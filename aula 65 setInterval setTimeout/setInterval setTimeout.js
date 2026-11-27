function mostraHora() {
    let data = new Date();
    return data.toLocaleTimeString('pt-BR', {
        hour12: false
    });
}

console.log(mostraHora());

const timer = setInterval(function () {  // função anonima 
    console.log(mostraHora()); // criar o contador e configura o tempo, em milisegundos.
}, 1000);

setTimeout(function (){
    clearInterval(timer); // para o timer.
}, 3000);

setTimeout(function (){
    console.log('O timer foi parado'); // pode usar o contador para mosttrar uma mensagem tambem.
}, 5000);


console.log('o codigo nao para de rodar') 
// ele nao espera o setTimeout ou o setInterval acabar para continuar o 
// codigo ele continua e qunado acaba a contagem ele volta e executa