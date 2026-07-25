// Função responsável por enviar os dados do fornecedor para o servidor
export async function analisarFornecedor(fornecedor) {
    const resposta = await fetch("http://localhost:3001/analisar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(fornecedor)
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(dados.erro || "Não foi possível gerar a análise.");
    }

    return dados.analise;
}
