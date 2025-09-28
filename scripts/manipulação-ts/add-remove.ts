// operações de adicionar e remover elementos em arrays
// Push - Adiciona um ou mais elementos ao final do array
// Pop - Remove o último elemento do array
// Unshift - Adiciona um ou mais elementos no início do array
// Shift - Remove o primeiro elemento do array

let frutas: string[] = ["maçã", "banana"]

frutas.push("uva")     // ["maçã", "banana", "uva"]
frutas.pop()           // ["maçã", "banana"]
frutas.unshift("pera") // ["pera", "maçã", "banana"]
frutas.shift()         // ["maçã", "banana"]