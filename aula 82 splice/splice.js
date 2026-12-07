const nomes = ['mateus', 'caio', 'enzo', 'lucas'];
//                 delete = quantos elementos quero deletar   
// .splice(indice, delete, adicionar-elem1, elem2, elem3);
const removido = nomes.splice(2, 0, 'roberto'); // quando adicionar vai ser no indice selecionado 
console.log(nomes);
console.log(removido); // tambem guarda o que foi apagado, mas guarda em um array 

/*
simulando "funções" de arrays
pop = nomes.splice(-1, 1); começa no indice -1 e deleta 1 
shift = nomes.splice(0, 1); começa no indice 0 e deleta 1
push = nomes.splice(nomes.length, 0, 'novo'); pega o tamanho do array e adiciona no final 
unshift = nomes.splice(0, 0, 'novo');  começa no indice 0 e adiciona no inicio do array

nem sempre vale a pena usar o splice, por exemplo na situação do push é mais facil usar o .push mesmo
mas é bom saber como funciona o splice, pois ele é mais versatil e pode ser usado em varias situações
vai ser usado em situações de pop e shift, mas tambem quando precisar adicionar ou mexer em algo no meio dos arrays
*/