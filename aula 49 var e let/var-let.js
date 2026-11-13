const verdadeira = true;

let nome =  'Mateus'; // tem escopo de bloco
var nome2 = 'Cunha';  // escopo de função
// let nao pode ser redeclarada o var pode. 


if (verdadeira) {
    let nome = 'Kioshi';  // dentro do bloco do if é como se fosse outra variavel, ai pode ser alterada.
    var nome2 = 'Furuya';  // o var nao e recriado é redeclarado, mas como o var pode, nao tem problema.
    console.log(nome, nome2);
}

console.log(nome, nome2);  
// por isso o console final muda apenas o var, pois ele foi redeclarado no codigo todo, 
// ja o let so foi recriado dentro do bloco do if.
// o unico bloco que o var respeita é a function, ou seja, se a var for declarada dentro da function nao 
// temos acesso a ela fora da function.