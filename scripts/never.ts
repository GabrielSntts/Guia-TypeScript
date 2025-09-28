// o tipo Never representa um valor que nunca ocorre.
// Por exemplo, uma função que lança uma exceção ou um erro, ou uma função que entra em um loop infinito.
// Essas funções nunca retornam um valor, ou seja, elas nunca chegam ao fim da execução normal.
// Portanto, o tipo de retorno dessas funções é Never.


let mensagem: string = 'Erro grave!'
function erro(mensagem: string): never {
    throw new Error(mensagem)
}

function loopInfinito(): never {
    while (true) {}
}

// Podemos usar o tipo Never para indicar que uma função nunca retorna um valor, ou seja, que ela sempre lança uma exceção ou entra em um loop infinito.
// Isso pode ser útil para evitar erros de compilação, por exemplo, quando usamos a função em um contexto onde um valor é esperado.