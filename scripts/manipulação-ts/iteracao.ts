// forEach, map, filter, find, some, every
// O ForEach é usado para iterar sobre cada elemento de um array e executar uma função para cada elemento.
// O Map é usado para criar um novo array a partir de um array existente, aplicando uma função a cada elemento do array original.
// O Filter é usado para criar um novo array contendo apenas os elementos que atendem a uma determinada condição.
// O Find é usado para encontrar o primeiro elemento em um array que atende a uma determinada condição.
// O Some é usado para verificar se pelo menos um elemento em um array atende a uma determinada condição.
// O Every é usado para verificar se todos os elementos em um array atendem a uma determinada condição.

let numeros: number[] = [1, 2, 3, 4, 5]

numeros.forEach(n => console.log(n * 2)) // 2, 4, 6, 8, 10
let dobrados = numeros.map(n => n * 2)   // [2, 4, 6, 8, 10]
let pares = numeros.filter(n => n % 2 === 0) // [2, 4]
let achou = numeros.find(n => n > 3) // 4
let existePar = numeros.some(n => n % 2 === 0) // true
let todosPositivos = numeros.every(n => n > 0) // true