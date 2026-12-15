import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './FormularioLivro.css'

function EditarLivro() {
  const { id } = useParams()
  const navegar = useNavigate()

  const [livro, setLivro] = useState('')
  const [descricao, setDescricao] = useState('')
  const [autor, setAutor] = useState('')
  const [editora, setEditora] = useState('')
  const [categoria, setCategoria] = useState('')
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function buscarLivro() {
      const { data, error } = await supabase
        .from('livros')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        alert('Erro ao consultar livro: ' + error.message)
        navegar('/livros')
      } else if (data) {
        setLivro(data.livro || '')
        setDescricao(data.descricao || '')
        setAutor(data.autor || '')
        setEditora(data.editora || '')
        setCategoria(data.categoria || '')
      }
      setCarregando(false)
    }

    buscarLivro()
  }, [id, navegar])

  async function atualizarLivro(e) {
    e.preventDefault()

    if (
      livro.trim() === '' ||
      descricao.trim() === '' ||
      autor.trim() === '' ||
      editora.trim() === '' ||
      categoria.trim() === ''
    ) {
      alert('Preencha todos os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('livros')
      .update({
        livro: livro,
        descricao: descricao,
        autor: autor,
        editora: editora,
        categoria: categoria,
      })
      .eq('id', id)

    if (error) {
      alert('Erro ao atualizar livro: ' + error.message)
    } else {
      alert('Livro atualizado com sucesso!')
      navegar('/livros')
    }
  }

  function voltar() {
    navegar('/livros')
  }

  if (carregando) {
    return (
      <PaginaLayout>
        <p>Carregando dados do livro...</p>
      </PaginaLayout>
    )
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario-livro">
        <h1>Editar Livro</h1>

        <form className="formulario-livro" onSubmit={atualizarLivro}>
          <CampoTexto
            label="Livro (Título)"
            tipo="text"
            value={livro}
            onChange={(e) => setLivro(e.target.value)}
          />

          <div className="campo-textarea">
            <label>Descrição</label>
            <textarea
              rows="4"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              required
            />
          </div>

          <CampoTexto
            label="Autor"
            tipo="text"
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
          />

          <CampoTexto
            label="Editora"
            tipo="text"
            value={editora}
            onChange={(e) => setEditora(e.target.value)}
          />

          <CampoTexto
            label="Categoria"
            tipo="text"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          />

          <div className="acoes-formulario">
            <Botao type="submit">Salvar Alterações</Botao>
            <Botao type="button" variant="secondary" onClick={voltar}>
              Voltar
            </Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default EditarLivro
