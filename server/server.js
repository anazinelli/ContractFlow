// Importa o Express
import express from "express";

// Permite comunicação entre React e servidor
import cors from "cors";

// Carrega variáveis do arquivo .env
import dotenv from "dotenv";

// Importa a OpenAI
import OpenAI from "openai";

dotenv.config();

if (!process.env.OPENAI_API_KEY) {
    console.error("OPENAI_API_KEY não configurada. Copie .env.example para .env.");
    process.exit(1);
}

// Cria o servidor
const app = express();

// Permite receber JSON
app.use(express.json());

// Libera acesso do React
app.use(cors());

// Cria cliente da OpenAI usando a chave do .env
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// Rota que receberá os dados do fornecedor
app.post("/analisar", async (req, res) => {

    // Recebe o fornecedor enviado pelo React
    const fornecedor = req.body;


    try {

        // Faz uma pergunta para a IA
        const resposta = await openai.chat.completions.create({

            model: "gpt-4.1-mini",

            messages: [
                {
                    role: "system",
                    content:
                        "Você é um especialista em contratos corporativos e deve gerar uma análise curta, objetiva e profissional."
                },

                {
                    role: "user",
                    content: `
Fornecedor: ${fornecedor.nome}
Categoria: ${fornecedor.categoria}
ERP: ${fornecedor.erp}
Financeiro: ${fornecedor.financeiro}
Catálogo: ${fornecedor.catalogo}
Responsável: ${fornecedor.owner}
Vigência: ${fornecedor.vigencia}

Faça uma análise deste fornecedor.
`
                }
            ]

        });

        // Devolve a resposta para o React
        res.json({
            analise: resposta.choices[0].message.content
        });

    } catch (erro) {
        console.error("Erro ao gerar análise:", erro.message);
        res.status(500).json({
            erro: "Não foi possível gerar a análise neste momento."
        });
}

}); // <- fecha o app.post

// Inicia o servidor
app.listen(3001, () => {
    console.log("Servidor rodando em http://localhost:3001");
});
