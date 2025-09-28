// As classes no TypeScript funcionam de maneira semelhante ao JavaScript, mas com a adição de tipos estáticos e modificadores de acesso.
// Aqui está um exemplo simples de uma classe em TypeScript:


class Empresa {
    nome: string;

    constructor(nome: string) {
        this.nome = nome;
    }

    // Public você pode acessar de qualquer lugar, se fosse Private só poderia ser acessado dentro da classe
    // Esse é um forte atributo do TypeScript, que ajuda a organizar/proteger os dados e a garantir que eles sejam usados corretamente.
    public apresentar(): void { // Método público
        console.log(`Bem-vindo à empresa ${this.nome}`);
    }
}

// Criando uma instância da classe Empresa
let vivo = new Empresa("Vivo");
vivo.apresentar();


/*==========================================================================================================================*/

// Outro ponto são as Heranças, que permitem criar uma nova classe baseada em uma classe existente.
// A classe derivada herda propriedades e métodos da classe base, permitindo reutilização de código e criação de hierarquias de classes.
// Usamos Extends para criar uma classe derivada.
// Aqui está um exemplo de herança em TypeScript:

class Funcionario extends Empresa {
    cargo: string;
    salario: number;

    constructor(nome: string, cargo: string, salario: number) { // Note que estamos passando o nome para a classe base
        super(nome); // Chama o construtor da classe base (Empresa)
        this.cargo = cargo;
        this.salario = salario;
    }
    detalhesFuncionario(): void { // Método específico da classe Funcionario
        console.log(`Funcionário: ${this.nome}, Cargo: ${this.cargo}, Salário: R$${this.salario}`);
    }
}

let funcionario1 = new Funcionario("Vivo", "Desenvolvedor TypeScript", 5000);
funcionario1.apresentar();
funcionario1.detalhesFuncionario();

