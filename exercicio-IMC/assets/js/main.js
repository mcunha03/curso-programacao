const form = document.getElementById('formulario');
form.addEventListener('submit', function(event) {
    event.preventDefault();

const inputPeso = document.getElementById('peso');
const inputAltura = document.getElementById('altura');

const peso = Number(inputPeso.value);
const altura = Number(inputAltura.value);
const imc = peso / (altura * altura);

if ( imc < 18.5){
    document.getElementById('resultado').innerHTML = `IMC = ${imc.toFixed(2)} Abaixo do peso`;
}else if  ( imc >= 18.5 && imc < 25){
    document.getElementById('resultado').innerHTML = `IMC = ${imc.toFixed(2)} Peso normal`;
}else if  ( imc >= 25 && imc < 30){
    document.getElementById('resultado').innerHTML = `IMC = ${imc.toFixed(2)} Sobrepeso`;
}else if  ( imc >= 30 && imc < 35){
    document.getElementById('resultado').innerHTML = `IMC = ${imc.toFixed(2)} Obesidade grau 1`;
}else if  ( imc >= 35 && imc < 40){
    document.getElementById('resultado').innerHTML = `IMC = ${imc.toFixed(2)} Obesidade grau 2`;
}else {
    document.getElementById('resultado').innerHTML = `IMC = ${imc.toFixed(2)} Obesidade grau 3`;
}
});

