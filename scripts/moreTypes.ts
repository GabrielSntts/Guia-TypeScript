// Podemos atribuir mais de um tipo a uma variável

// Neste exemplo, a variável multiType pode ser um número ou uma string
// O operador pipe (|) é usado para separar os tipos
let multiType: number | string;
multiType = 20;
multiType = "Vinte";

//OBS.: Esta é uma opção melhor ao invés de usar o tipo any, pois o "any" desabilita o sistema de tipos do TypeScript

console.log(multiType);
// Também podemos usar tipos de união em arrays
let multiTypeArray: (number | string)[];
multiTypeArray = [1, 'dois', 3, 'quatro'];
console.log(multiTypeArray);