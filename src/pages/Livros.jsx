import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import LinhaLivro from '../components/LinhaLivro'
import './Livros.css'

function Livros() {
  const [livros, setLivros] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [busca, setBusca] = useState('')
  const navegar = useNavigate()

  async function buscarLivros() {
    setCarregando(true)
    const { data, error } = await supabase
      .from('livros')
      .select('*')
      .order('livro', { ascending: true })

    if (error) {
      alert('Erro ao consultar livros: ' + error.message)
    } else {
      setLivros(data || [])
    }
    setCarregando(false)
  }

  useEffect(() => {
    buscarLivros()
  }, [])

  function irParaNovoLivro() {
    navegar('/novolivro')
  }

  function irParaDetalhes(id) {
    navegar(`/detalheslivro/${id}`)
  }

  function irParaEditar(id) {
    navegar(`/editarlivro/${id}`)
  }

  async function excluirLivro(id, titulo) {
    const confirmar = window.confirm(`Deseja realmente excluir o livro "${titulo}"?`)
    if (!confirmar) return

    const { error } = await supabase.from('livros').delete().eq('id', id)

    if (error) {
      alert('Erro ao excluir livro: ' + error.message)
    } else {
      alert('Livro excluído com sucesso!')
      buscarLivros()
    }
  }

  const livrosFiltrados = livros.filter(
    (item) =>
      item.livro.toLowerCase().includes(busca.toLowerCase()) ||
      item.autor.toLowerCase().includes(busca.toLowerCase()) ||
      item.categoria.toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <PaginaLayout>
      <div className="pagina-livros">
        <div className="cabecalho-livros">
          <h1>Livros Cadastrados</h1>
          <Botao type="button" onClick={irParaNovoLivro}>
            Novo Livro
          </Botao>
        </div>

        <div className="barra-busca">
          <input
            type="text"
            placeholder="Filtrar por título, autor ou categoria..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <table className="tabela-livros">
          <thead>
            <tr>
              <th>Livro</th>
              <th>Autor</th>
              <th>Editora</th>
              <th>Categoria</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {carregando ? (
              <tr>
                <td colSpan="5">Carregando acervo...</td>
              </tr>
            ) : livrosFiltrados.length === 0 ? (
              <tr>
                <td colSpan="5">Nenhum livro encontrado.</td>
              </tr>
            ) : (
              livrosFiltrados.map((item) => (
                <LinhaLivro
                  key={item.id}
                  item={item}
                  onDetalhes={irParaDetalhes}
                  onEditar={irParaEditar}
                  onExcluir={excluirLivro}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </PaginaLayout>
  )
}

export default Livros
