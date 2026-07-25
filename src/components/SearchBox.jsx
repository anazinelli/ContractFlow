function SearchBox({
    pesquisa,
    setPesquisa,
    onPesquisar
}) {

  return (
    <section>

      {/* Campo de pesquisa */}
      <input
        type="text"

        placeholder="Pesquisar fornecedor..."

        value={pesquisa}

        onChange={(event) => setPesquisa(event.target.value)}
      />

      {/* Botão */}
      <button onClick={onPesquisar}>
        Consultar
      </button>

    </section>
  );
}

export default SearchBox;
