let stone: string = "Pedra"
let paper: string = "Papel"
let scissors: string = "Tesoura"
let minhaJogada: string

function jokenpo (minhaJogada:string): string {

    const jogadas = [stone, paper, scissors]
    const jogadaAleatoria = Math.floor(Math.random() *jogadas.length)
    const jogadaBot = jogadas[jogadaAleatoria]

    if (minhaJogada === stone && jogadaBot === scissors) {
        return `Você jogou ${minhaJogada} e ganhou, eu joguei ${jogadaBot}. Parabéns!`
    } else if (minhaJogada === paper && jogadaBot === stone) {
        return `Você jogou ${minhaJogada} e ganhou, eu joguei ${jogadaBot}. Parabéns!`
    } else if (minhaJogada === scissors && jogadaBot === paper) {
        return `Você jogou ${minhaJogada} e ganhou, eu joguei ${jogadaBot}. Parabéns!`
    } else if (minhaJogada === jogadaBot) {
        return `Houve um empate! Ambos jogamos ${jogadaBot}` 
    } else{
        return `Você Perdeu! Você jogou ${minhaJogada} e eu ${jogadaBot}, tente novamente.`
    }
}

let jogada = jokenpo (stone)
console.log (jogada)


