// No typescript, um Object é um tipo que representa qualquer valor que não seja um tipo primitivo (number, string, boolean, symbol, null ou undefined).
// Ou seja, um Object pode ser um array, uma função, um objeto literal, uma classe, etc.

/*
let Person: object = {
    nome: 'Gabriel',
    idade: 18,
    altura: 1.83,
    ativo: true
}
*/


// Podemos acessar as propriedades do objeto usando a notação de ponto ou colchetes.
//console.log(person.nome)
//console.log(person['idade'])
//console.log(person.ativo)

function exibirObjeto(person: {nome: string, idade: number, altura:number, ativo:boolean }) {
    const pessoa = person.nome + '' + person.idade + '' + person.altura + '' + person.ativo 
    return `Vou exibir os dados da pessoa: ${pessoa}`

}