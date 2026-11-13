const min = 0;
const max = 100;
let rand = random(min, max);

function random (min, max){
    const r = Math.random() *(max - min) + min; 
    return Math.floor(r);
};

function fizzbuzz (rand) {
    if (typeof rand !== 'number') {
        return `${rand}`
    }
    if (rand % 3 === 0 && rand % 5 === 0){
        return 'FizzBuzz';
    }
    if (rand % 3 === 0){
        return 'Fizz';
    }
    if (rand % 5 === 0){
        return 'Buzz';
    }
    return rand;
}

const resultado = fizzbuzz(rand);
console.log(resultado);
