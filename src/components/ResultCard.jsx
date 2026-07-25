// Componente  responsável por exibir o resultado da pesquisa.
//
// "props" são informações que outro componente envia.
// Neste caso vamos receber os dados do fornecedor.

function ResultCard({ fornecedor, analiseIA }) {

    // Se nenhum fornecedor foi pesquisado ainda...
    if(!fornecedor) {
        return (
            <div className="result">

                <h3>Nenhuma consulta realizada</h3>

                <p>
                    Pesquise um fornecedor para visualizar as informações.
                </p>
            </div>
        )
    }
//Quando existir um fornecedor...
    return (
    <div className="result">
        
        <h3>{fornecedor.nome}</h3>

        <p>
            <strong>Categoria:</strong> {fornecedor.categoria}
        </p>

        <p>
            <strong>ERP:</strong> {fornecedor.erp}
        </p>

        <p>
            <strong>Financeiro:</strong> {fornecedor.financeiro}
        </p>

        <p>
            <strong>Catálogo:</strong> {fornecedor.catalogo}
        </p>

        <p>
            <strong>Responsável:</strong> {fornecedor.owner}
        </p>

        <p>
            <strong>Vigência:</strong> {fornecedor.vigencia}
        </p>
        <hr />

<h3>🤖 Análise Inteligente</h3>

<p
  style={{
    whiteSpace: "pre-line",
    lineHeight: "1.7",
    marginTop: "10px"
  }}
>
  {analiseIA || "Clique em Consultar para gerar a análise."}
</p>
    </div>
);
}
export default ResultCard;
