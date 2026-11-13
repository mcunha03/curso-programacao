// declaraçao de funçao (function hoisting)
falaOi(); // o hoisting significa que podemos chamar a funçao fora da ordem que mantem sua funcionalidade

function falaOi () {
    console.log('oi');
};

// First-class objetcs (Objetos de primeria classe)
// function expression
const souUmDado = function() {
    console.log('Sou um dado');
};
souUmDado();

// arrow function 
const arrow = ()  => {
    console.log('sou uma arrow function');
};
arrow();

// dentro de um objeto
const objeto = {
    falar() {    // dentro do objeto podemos declarar dessa forma sem a "function"
        console.log('dentro do objeto');  // se quiser podemos usar a palavra 'function' para declarar tambem que vai dar certo da mesma forma
    }
};
objeto.falar();

