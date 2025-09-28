// Enum são numerações, ou seja, um conjunto de constantes pré-definidas.
// Cada valor dentro do enum recebe um número, começando do 0, ou seja, o primeiro valor é 0, o segundo é 1, o terceiro é 2 e assim por diante.
// Podemos também definir o valor inicial, por exemplo, se definirmos o valor inicial como 1, o primeiro valor será 1, o segundo será 2, o terceiro será 3 e assim por diante.
// Podemos também definir valores específicos para cada valor dentro do enum. (ou seja, podemos definir o valor do primeiro como 1, o segundo como 3, o terceiro como 5 e assim por diante.)


enum semana {
    domingo,
    segunda,
    terca,
    quarta,
    quinta,
    sexta,
    sabado
}


console.log (semana.terca)
console.log (semana[3])