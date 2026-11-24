// clousures é a "habilidade" de acessar seu proprio escopo lexico
// e tambem aos escopos aos quais esta localizado, seja o escopo geral ou o especifico ou o proprio

function retornaFuncao(nome) {
    return function () {
        return nome;
    };
}

const funcao = retornaFuncao('Mateus');
const funcao2 = retornaFuncao('Kioshi');


console.dir(funcao());
console.dir(funcao2());
