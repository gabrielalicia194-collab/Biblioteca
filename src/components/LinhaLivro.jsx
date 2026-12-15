function LinhaLivro({ item, onDetalhes, onEditar, onExcluir }) {
  return (
    <tr>
      <td>{item.livro}</td>
      <td>{item.autor}</td>
      <td>{item.editora}</td>
      <td>{item.categoria}</td>
      <td>
        <button
          type="button"
          className="botao-acao botao-detalhes"
          onClick={() => onDetalhes(item.id)}
        >
          Detalhes
        </button>
        <button
          type="button"
          className="botao-acao botao-editar"
          onClick={() => onEditar(item.id)}
        >
          Editar
        </button>
        <button
          type="button"
          className="botao-acao botao-excluir"
          onClick={() => onExcluir(item.id, item.livro)}
        >
          Excluir
        </button>
      </td>
    </tr>
  )
}

export default LinhaLivro
