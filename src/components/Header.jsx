import { Bot } from "lucide-react";

function Header() {
    return (
        <header>

        <h1 className="title">
            <Bot
            size={42}
            color="#7ED957"
            />
            ContractFlow
                </h1>

                <h2>
                    Gestão Inteligente de Contratos
                </h2>

                <p>
                    Centralize informações, identifique inconsistências e receba
                    recomendações para apoiar a tomada de decisão.
                </p>
            </header>
         );
     }

     export default Header;
     