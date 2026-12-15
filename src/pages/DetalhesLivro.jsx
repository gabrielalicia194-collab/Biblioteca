import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './DetalhesLivro.css'

function DetalhesLivro() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [dadosLivro, setDadosLivro] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function carregarDetalhes() {
      const { data, error } = await supabase
        .from('livros')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        alert('Erro ao carregar detalhes do livro: ' + error.message)
        navegar('/livros')
      } else {
        setDadosLivro(data)
      }
      setCarregando(false)
    }

    carregarDetalhes()
  }, [id, navegar])

  if (carregando) {
    return (
      <PaginaLayout>
        <p>Carregando informações da obra...</p>
      </PaginaLayout>
    )
  }

  if (!dadosLivro) {
    return null
  }

  return (
    <PaginaLayout>
      <div className="pagina-detalhes-livro">
        <h1>Detalhes do Livro</h1>

        <div className="cartao-detalhes">
          <div className="grupo-info">
            <span className="rotulo">Título da Obra</span>
            <p className="titulo-destaque">{dadosLivro.livro}</p>
          </div>

          <div className="grade-info">
            <div className="grupo-info">
              <span className="rotulo">Autor</span>
              <p>{dadosLivro.autor}</p>
            </div>

            <div className="grupo-info">
              <span className="rotulo">Editora</span>
              <p>{dadosLivro.editora}</p>
            </div>

            <div className="grupo-info">
              <span className="rotulo">Categoria</span>
              <p>{dadosLivro.categoria}</p>
            </div>
          </div>

          <div className="grupo-info">
            <span className="rotulo">Descrição / Sinopse</span>
            <p className="texto-descricao">{dadosLivro.descricao || 'Sem descrição informada.'}</p>
          </div>

          <div className="acoes-detalhes">
            <Botao type="button" onClick={() => navegar(`/editarlivro/${dadosLivro.id}`)}>
              Editar Livro
            </Botao>
            <Botao type="button" variant="secondary" onClick={() => navegar('/livros')}>
              Voltar para Listagem
            </Botao>
          </div>
        </div>
      </div>
    </PaginaLayout>
  )
}

export default DetalhesLivro
