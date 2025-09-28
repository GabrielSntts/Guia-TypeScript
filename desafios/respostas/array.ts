function encontrarMaior(array: number[]): number {
    if (array.length === 0) {
        throw new Error("O array não pode ser vazio.");
    }

    let maior = array[0]; 

    for (let i = 1; i < array.length; i++) {
        if (array[i] > maior) {
            maior = array[i]; 
        }
    }

    return maior;
}

let array = [4, 7, 1, 9, 3];
console.log("O maior número é:", encontrarMaior(numeros));