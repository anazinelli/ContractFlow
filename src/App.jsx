import { useState } from "react";

import Header from "./components/Header";
import SearchBox from "./components/SearchBox";
import ResultCard from "./components/ResultCard";

import { getContracts } from "./services/contractService";
import { analisarFornecedor } from "./services/openaiService";

function App() {
  // Carrega todos os contratos do JSON
  const contracts = getContracts();

  // Guarda o fornecedor encontrado
  const [fornecedor, setFornecedor] = useState(null);
  // Guarda o texto digitado pelo usuário
  const [pesquisa, setPesquisa] = useState("");
  const [analiseIA, setAnaliseIA] = useState("");

  function gerarAnaliseLocal(resultado) {
    let analise = "";

    if (
      resultado.erp === resultado.financeiro &&
      resultado.financeiro === resultado.catalogo
    ) {
      analise += "✅ Os valores entre ERP, Financeiro e Catálogo estão consistentes.\n\n";
    } else {
      analise += "⚠ Foi identificada divergência entre ERP, Financeiro e Catálogo.\n\n";
    }

    if (
      resultado.presenteERP === "Sim" &&
      resultado.presenteFinanceiro === "Sim" &&
      resultado.presenteCatalogo === "Sim"
    ) {
      analise += "✅ O fornecedor está cadastrado em todos os sistemas.\n\n";
    } else {
      analise += "⚠ Existem sistemas onde o fornecedor não está cadastrado.\n\n";
    }

    return `${analise}📌 Recomendação: realizar acompanhamento periódico do contrato e validar as informações antes da renovação.`;
  }

  async function pesquisarFornecedor() {
    const resultado = contracts.find((contrato) =>
      contrato.nome.toLowerCase().includes(pesquisa.trim().toLowerCase())
    );

    setFornecedor(resultado || null);

    if (!resultado) {
      setAnaliseIA("");
      return;
    }

    setAnaliseIA("Gerando análise...");

    try {
      setAnaliseIA(await analisarFornecedor(resultado));
    } catch {
      setAnaliseIA(gerarAnaliseLocal(resultado));
    }
  }

return (
  <div className="container">

    <Header />

    <SearchBox 
    pesquisa={pesquisa}
    setPesquisa={setPesquisa}
    onPesquisar={pesquisarFornecedor}
    />

    <ResultCard
    fornecedor={fornecedor}
    analiseIA={analiseIA}
/>

  </div>
);
}

export default App;
