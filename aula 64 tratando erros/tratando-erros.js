
/*
try {
// é executado quando nao ha erros 
    console.log('Abri um arquivo');
    console.log('Manipulei o arquivo e gerou erro');
} catch (error) {
//  é executado quando ha erros 
    console.error("Ocorreu um erro:", error.message);
} finally {
// é executado sempre, independente do resultado do try...catch, mas pode ser omitido 
    console.log('Fechando o arquivo');
}
// fechamos o arquivo no finally pois nao sabemos se vai dar erro ou nao 
// assim nao sabemos se vai executar o try ou o catch
// entao se fecharmos em algum dos dois pode dar erro e nao fechar o arquivo 
// por isso sempre fechamos no finally

*/

function retornaHora(data) {
    if (data && !(data instanceof Date)) {
        throw new TypeError('Esperando instancia de Date.');
    }

    if (!data) {
        data = new Date();
    }
    return data.toLocaleTimeString('pt-BR', {
        hour12: false
    });
}


try{
    const data = new Date('01-01-1970 12:58:12');
    const hora = retornaHora(data);
    console.log(hora);
} catch (error) {
    // tratamento do erro
    console.error("Ocorreu um erro:", error.message);
} finally {
    console.log('Tenha um bom dia');
}
