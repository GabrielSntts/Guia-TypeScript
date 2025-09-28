// o readonly em TypeScript é usado para criar propriedades ou variáveis que não podem ser reatribuídas após sua inicialização.
// Isso significa que, uma vez que um valor é atribuído a uma propriedade ou variável marcada como readonly, ele não pode ser alterado posteriormente.
// O readonly é útil para garantir a imutabilidade de certos valores

interface Pessoa {
    readonly nome: string
    readonly idade: number
    readonly altura: number
    readonly nacionalidade: string
    readonly ativo: boolean
}

let pessoa: Pessoa = {
    nome: 'Gabriel',
    idade: 18,
    altura: 1.83,
    nacionalidade: 'Brasileiro',
    ativo: true
}       

console.log(pessoa)

// pessoa.nome = 'João' // Isso geraria um erro de compilação, pois nome é readonly
// pessoa.idade = 20 // Isso geraria um erro de compilação, pois idade é readonly



/*==========================================================================================================================*/

// Agora para classes, podemos usar o readonly para propriedades de classe que não devem ser alteradas após a criação do objeto.
// Aqui está um exemplo:

class Carro {
    readonly marcaClass: string;
    readonly modeloClass: string;
    readonly anoClass: number;  
    readonly cor: string;

    constructor(marca: string, modelo: string, ano: number, cor: string) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.cor = cor;
    }
    detalhes(): void {
        console.log(`Carro: ${this.marca} ${this.modelo}, Ano: ${this.ano}, Cor: ${this.cor}`);
    }
}

let meuCarro = new Carro("Toyota", "Corolla", 2020, "Prata");
meuCarro.detalhes();