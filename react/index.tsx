// Mesmo o código estando muito simples e intuitivo, vou comentar coisas básicas para facilitar o entendimento
// O site conta com duas caixas de texto, uma para o nome e outra para a idade
// Quando o usuário digitar o nome e a idade, uma mensagem personalizada será exibida na tela


import { useState } from "react";

export default function App() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");

  return (
    <div className="font-sans text-center mt-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Site em React feito com TypeScript</h1>

      <div className= "flex flex-col sm:flex-row justify-center gap-4 mb-8 px-4">
        <input // Campo do nome
          type="text"
          placeholder="Digite seu nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        <input // Campo da idade
          type="number"
          placeholder="Digite sua idade"
          value={idade}
          onChange={(e) => setIdade(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {nome && idade !== "" && ( // Valida se os dois campos foram preenchidos e se sim, exibe a mensagem personalizada
        <p className="mt-6 text-lg text-gray-700 px-4 max-w-2xl mx-auto"> 
          Olá <b className="text-blue-600">{nome}</b>, você tem <b className="text-blue-600">{idade}</b> anos e está usando uma aplicação{" "}
          <b className="text-blue-600">React.tsx</b> do Guia feito pelo Desenvolvedor <b className="text-blue-600">GabrielSntts</b>. Ótima escolha! ❤️🚀
        </p>
      )}
    </div>
  );
}

// OBS.: Junto ao index.tsx eu utilizei o TailwindCSS
