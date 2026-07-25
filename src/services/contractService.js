// Importa nossa base de dados
import contracts from "../data/contracts.json";

/*
Esta função devolve todos os contratos.
No futuro ela poderá buscar informações de uma API.
*/

export function getContracts() {
    return contracts;
}
