// funçao construtora, Date sempre com o D maiusculo

//const data = new Date (0); 
//01/01/1970 Timestamp unix ou epoca unix ("marco zero"),  datas antes disso devem ter valor negativo

// os meses começam a contar do 0 e vai ate o 11

//const data = new Date (2003, 8, 21, 12, 27, 45, 387);  (ano, mes, dia, hora, minuto, segundo, milisegundo)
/*
const data = new Date('2003-09-21 12:38:54')
console.log('Dia', data.getDate())
console.log('Mês', data.getMonth() + 1) // Mes começa no 0 
console.log('Ano', data.getFullYear())
console.log('Hora', data.getHours())
console.log('Min', data.getMinutes())
console.log('Seg', data.getSeconds())
console.log('Ms', data.getMilliseconds())
console.log('Dia semana', data.getDay()) // 0- Domingo, 6- Sabado
console.log(data.toString());
*/


function zeroAEsquerda (num) {
    return num >= 10 ? num : `0${num}`;
}

function formataData(data) {
    const dia = zeroAEsquerda(data.getDate());
    const mes = zeroAEsquerda(data.getMonth() + 1);
    const ano = zeroAEsquerda(data.getFullYear());
    const hora = zeroAEsquerda(data.getHours());
    const min = zeroAEsquerda(data.getMinutes());
    const seg = zeroAEsquerda(data.getSeconds());

    return `${dia}/${mes}/${ano} ${hora}:${min}:${seg}`
}

const data = new Date();
const dataBrasil = formataData(data);
console.log(dataBrasil)