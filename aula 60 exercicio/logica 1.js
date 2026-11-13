const min = 1;
const max = 50;
const numeroA = random1(min, max);
const numeroB = random2(min, max);
const resultado = compara(numeroA, numeroB);

function random1 (min, max){
    const r = Math.random() *(max - min) + min; 
    return Math.floor(r);
};

function random2 (min, max){
    const r = Math.random() *(max - min) + min; 
    return Math.floor(r);
};

function compara (numeroA, numeroB){
    if (numeroA > numeroB) {
        console.log(`o numero A: ${numeroA} é maior! o numero B era ${numeroB}.`);
    } else {console.log(`o numero B: ${numeroB} é maior! o numero A era ${numeroA}.`)}
}

function compara2 (numeroA, numeroB){     // operação ternaria
return numeroA > numeroB ? numeroA : numeroB;  // mais simples e curta
}

console.log(`o numero maior é ${compara2(numeroA, numeroB)}`);

const arrow = (numeroA, numeroB) => numeroA > numeroB ? `o numero A é maior ${numeroA}` : `o numero B é maior ${numeroB}`; 
// arrow function

console.log(arrow(numeroA, numeroB));