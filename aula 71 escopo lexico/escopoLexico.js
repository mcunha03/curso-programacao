// escopo lexico 
// é basicamente os blocos de cada variavel

const nome = 'Mateus';

function falaNome() {
    console.log(nome);
}


function usaFalaNome() {
    falaNome ();
}
usaFalaNome();
