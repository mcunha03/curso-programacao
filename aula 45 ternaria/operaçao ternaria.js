// (condição) ? 'valor para verdadeiro' : 'valor para falso';
const pontuacaoUsuario = 999;
const nivelUsuario = pontuacaoUsuario >= 1000 ? 'Usuário VIP' : 'Usuário normal';
/*  Versao longa: 

if (pontuacaoUsuario >= 1000) {
    console.log('Usuário VIP');
} else {
    console.log('Usuário normal');
}
*/



const corUsuario = 'azul';
const corPadrao = corUsuario || 'Preta';  
// se o usuario selecionar a cor, vai ser a selecionada, caso nao selecione sera azul.
