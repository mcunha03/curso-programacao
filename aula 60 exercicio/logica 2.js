const largura = 1920;
const altura = 1080

function ePaisagem (largura, altura) {
   return largura > altura ? true : false; 
}

const resultado = ePaisagem(largura, altura);   

console.log(resultado);


const paisagem = (largura, altura) => largura > altura;  // arrow function

console.log(paisagem(largura, altura));