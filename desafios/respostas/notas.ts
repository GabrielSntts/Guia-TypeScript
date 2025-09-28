let np1: number 
let np2: number
let pim: number
let aprovado: number = 7.00
let exame: number = 5

function calcularAprovado (np1:number, np2: number, pim: number): string {

    const calcMedia = (4*np1 + 4*np2 + 2*pim) / 10


    if ( calcMedia >= aprovado) {
        return `Parabens! Você foi aprovado neste curso. Sua média foi: ${calcMedia.toFixed(2)}`
    }
    if (calcMedia > exame && calcMedia < aprovado) {
        return `Exame! Infelizmente você não atingiu a média e terá que fazer o exame. Sua média foi: ${calcMedia.toFixed(2)}`
    } else {
        return `Reprovado! Você reprovou no curso. Sua média foi: ${calcMedia.toFixed(2)}`
    }
}

let resposta = calcularAprovado (7.0, 8.5, 7.0);
console.log (resposta)