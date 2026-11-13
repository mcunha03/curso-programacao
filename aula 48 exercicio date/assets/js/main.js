/*const d = new Date();
const hrBrasil = horario(d);
const dataBrasil = date(d);
const mesBrasil = mesAtual(d);
const diaSemana = semana(d);

function zeroAEsquerda (num) {
    return num >= 10 ? num : `0${num}`;
}

function horario(d) {
    const hora = zeroAEsquerda(d.getHours());
    const min = zeroAEsquerda(d.getMinutes());

    return `${hora}:${min}`
}

function mesAtual(d) {
    const mes = d.getMonth();
    
    switch (mes){
        case 0: return 'Janeiro';
        case 1: return 'Fevereiro';
        case 2: return 'Março';
        case 3: return 'Abril';
        case 4: return 'Maio';
        case 5: return 'Junho';
        case 6: return 'Julho';
        case 7: return 'Agosto';
        case 8: return 'Setembro';
        case 9: return 'Outubro';
        case 10: return 'Novembro';
        case 11: return 'Dezembro';
        
    }
}

function date (d) {
    const dia = zeroAEsquerda(d.getDate());
    const ano = d.getFullYear();

    return `${dia} de ${mesAtual(d)} de ${ano}`
}

function semana (d){
    const dia = d.getDay();

    switch  (dia){
        case 0: return 'Domingo'
        case 1: return 'Segunda'
        case 2: return 'Terça'
        case 3: return 'Quarta'
        case 4: return 'Quinta'
        case 5: return 'Sexta'
        case 6: return 'Sabado'
        default: 'ERRO'
    }

}

document.querySelector('h1').innerHTML = `${diaSemana}, ${dataBrasil} ${hrBrasil}`;
console.log (dataBrasil, hrBrasil);
*/


const h1 = document.querySelector('.container h1');
const data = new Date();
h1.textContent = data.toLocaleString('pt-BR', { dateStyle: 'full', timeStyle: 'short' });
