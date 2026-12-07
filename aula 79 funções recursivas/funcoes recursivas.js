// funções recursivas saõ funções que chamam a si mesmas

function recursiva(max) {
    if (max > 10) return; // atenção a condição de parada 
    console.log(max);
    max++;
    recursiva(max);
}

recursiva(1);