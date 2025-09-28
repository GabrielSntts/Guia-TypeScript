// interface deve ser usada para definir a estrutura de um objeto, ou seja, quais propriedades ele deve ter e quais são os tipos dessas propriedades.
// Podemos usar interfaces para garantir que um objeto tenha uma estrutura específica, o que ajuda a evitar erros de digitação e facilita a manutenção do código.
// Podemos definir propriedades obrigatórias e opcionais em uma interface, usando o símbolo "?" para indicar que uma propriedade é opcional.
// Também podemos definir métodos em uma interface, que são funções associadas a um objeto.

interface Carro {
    marca: string
    modelo: string
    ano: number
    portas: number
    atualizarModelo?: (modelo: string) => void // propriedade opcional
}

let ford: Carro = {
    marca: 'Ford',
    modelo: 'Mustang',
    ano: 2020,
    portas: 2
}

// console.log(ford.modelo, + '' + ford.ano, + '' + ford.portas)

function exibirCarro(carro: Carro): string {
    return `O carro é um ${carro.marca} ${carro.modelo} do ano ${carro.ano} com ${carro.portas} portas.`
}