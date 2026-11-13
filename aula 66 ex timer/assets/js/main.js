const relogio = document.querySelector('.relogio');
const iniciar = document.querySelector('.iniciar');
const pausar = document.querySelector('.pausar');
const zerar = document.querySelector('.zerar');
let segundos = 0; // a variavel segundos é para podermos alterar a hora de seg em seg, começa zerado para a contagem tambem começar do zero
let timer; // criamos o time fora para ter acesso a ele em todas as functions
     // se criarmos ele dentro de alguma delas nao terermos acesso pelas outras e o coidgo vai dar erro


function criaHoraSegundos(segundos) {         // criamos o começo da hora no marco zero 
    const data = new Date(segundos * 1000);   // so precisamos que esteja 00:00:00 
    return data.toLocaleTimeString('pt-BR',{  // a forma mais facil de achar esse hr é pegar o marco zero
        hour12: false,
        timeZone: 'UTC' // time zone do marco zero, se nao colocarmos no time zone certo 
    });                 // vai aparecer no nosso time zone, que é diferente do marco zero 
}                       // logo a hora nao vai ser 00:00:00, como precisamos 

function iniciaRelogio() {
    timer = setInterval(function(){
        segundos++;
        relogio.innerHTML = criaHoraSegundos(segundos);
    }, 1000)
}

function pausarRelogio() {
    clearInterval(timer);
}

function zerarRelogio() {
    clearInterval(timer);
    segundos = 0;
    relogio.innerHTML = criaHoraSegundos(segundos);
}

document.addEventListener('click', function(e) { //seleciona todos os clicks da pagina
    const el = e.target;  // ve qual elemento foi clicado 

    if(el.classList.contains('zerar')){  // seleciona a classe do botao de foi clicado 
        relogio.classList.remove('pausado');  // a partir daqui criamos o que acontece
        zerarRelogio();                       //quando cada botao é clicado
    }

    if(el.classList.contains('iniciar')){
        relogio.classList.remove('pausado');
        clearInterval(timer);
        iniciaRelogio();
    }

    if(el.classList.contains('pausar')){
        relogio.classList.add('pausado');
        pausarRelogio();
    }
});


/* 
outra opção de fazer a mesma coisa 
com mais codigo, so que mais "basico" para quem nao conhece todas funcionalidades
funciona tambem, mas sempre é melhor deixar o codigo o menor e mais limpo possivel.

iniciar.addEventListener('click', function(event) {
    relogio.classList.remove('pausado');
    clearInterval(timer);
    iniciaRelogio();
});

pausar.addEventListener('click', function(event) {
    relogio.classList.add('pausado');
    pausarRelogio();
});

zerar.addEventListener('click', function(event) {
    relogio.classList.remove('pausado');
    zerarRelogio();
});
*/
