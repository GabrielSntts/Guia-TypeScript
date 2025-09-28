// O sort ordena os elementos do array em ordem alfabética ou numérica
// O reverse inverte a ordem dos elementos do array
// O join une todos os elementos do array em uma string, separados por um caractere especificado
// O concat junta dois ou mais arrays em um novo array
// O slice retorna uma cópia de uma parte do array, especificada por um intervalo de índices
// O splice remove ou substitui elementos do array em um índice específico

let letras: string[] = ["c", "a", "b"]

letras.sort()     // ["a", "b", "c"]
letras.reverse()  // ["c", "b", "a"]

console.log(letras.join("-")) // "c-b-a"

let mais = letras.concat(["d", "e"]) // ["c", "b", "a", "d", "e"]

let copia = letras.slice(0, 2) // ["c", "b"]

letras.splice(1, 1, "z") // remove 1 item na posição 1 e adiciona "z"
// resultado: ["c", "z", "a"]

let soma = [1, 2, 3, 4].reduce((total, n) => total + n, 0)
// 10