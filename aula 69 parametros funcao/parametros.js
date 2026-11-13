// arguments sustenta todos os argumentos enviados, funciona apenas quando esta declarada como function
function funcao(a, b, c, d, e, f) { // parametros sao as informações da funcao que ainda preciso ver melhor o que sao exatamente 
    console.log(a, b, c, d, e, f);
}
funcao(1, 2, 3); // argumentos sao os valores enviados aos parametros

function contas(a, b = 2, c = 4) { // caso os valores de 'b' e 'c' nao sejam enviados serao considerados os  
console.log(a + b + c)             // valores padrao definidos na decalração dos parametros da function
}
contas(2, 10, 20);


function desestruturacao({ nome, sobrenome, idade }) {// pode ser feito com array tambem, funciona da mesma forma
    console.log(nome, sobrenome, idade);
}
let obj = { nome: 'mateus', sobrenome: 'cunha', idade: 23 };
desestruturacao(obj);

function conta(operador, acumulador, ...numeros) { // os ... sao o rest operator, tudo que vier depois do 
    for(let numero of numeros){                  // acumulador sera considerado numero e vira dentro do array
                    
      if (operador === '+') acumulador += numero; // pode ser usado com os outros operadores tambem
    }
    console.log(acumulador);
       
}
conta('+', 0, 20, 30, 40, 50);

//todas as fomas de uso das functions sao bem parecidas, so a arrow function que muda um pouco mais 
// mas ainda assim parecido tambem 