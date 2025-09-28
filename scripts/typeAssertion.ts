// O Type Assertion em TypeScript é uma maneira de informar ao compilador que você tem mais conhecimento sobre o tipo de uma variável do que ele tem.
// Isso é útil quando você sabe que uma variável é de um tipo específico, mas o compilador não consegue inferir isso automaticamente.
// Existem duas sintaxes para fazer Type Assertion: a sintaxe "as" e a sintaxe de "angle brackets" (< >).

interface Jogo {
    nome: string
    ano: number
    genero: string
}

const jogo = {} as Jogo // Sintaxe "as"
jogo.nome = 'The Last of Us'
jogo.ano = 2013
jogo.genero = 'Ação e Aventura'

// Ou const jogo = <Jogo>{} // Sintaxe de "angle brackets" (< >)

