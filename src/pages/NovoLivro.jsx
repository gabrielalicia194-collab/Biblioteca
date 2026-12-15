import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './FormularioLivro.css'

function NovoLivro() {
  const [livro, setLivro] = useState('')
  const [descricao, setDescricao] = useState('')
  const [autor, setAutor] = useState('')
  const [editora, setEditora] = useState('')
  const [categoria, setCategoria] = useState('')
  const navegar = useNavigate()

  async function cadastrarLivro(e) {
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

    const { error } = await supabase.from('livros').insert({
      livro: livro,
      descricao: descricao,
      autor: autor,
      editora: editora,
      categoria: categoria,
    })

    if (error) {
      alert('Erro ao cadastrar livro: ' + error.message)
    } else {
      alert('Livro cadastrado com sucesso!')
      navegar('/livros')
    }
  }

  function voltar() {
    navegar('/livros')
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario-livro">
        <h1>Cadastrar Novo Livro</h1>

        <form className="formulario-livro" onSubmit={cadastrarLivro}>
          <CampoTexto
            label="Livro (Título)"
            tipo="text"
            value={livro}
            onChange={(e) => setLivro(e.target.value)}
            placeholder="Digite o título do livro"
          />

          <div className="campo-textarea">
            <label>Descrição</label>
            <textarea
              rows="4"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Digite uma breve sinopse ou descrição da obra"
              required
            />
          </div>

          <CampoTexto
            label="Autor"
            tipo="text"
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            placeholder="Digite o nome do autor"
          />

          <CampoTexto
            label="Editora"
            tipo="text"
            value={editora}
            onChange={(e) => setEditora(e.target.value)}
            placeholder="Digite a editora"
          />

          <CampoTexto
            label="Categoria"
            tipo="text"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            placeholder="Ex.: Romance, Tecnologia, História"
          />

          <div className="acoes-formulario">
            <Botao type="submit">Cadastrar</Botao>
            <Botao type="button" variant="secondary" onClick={voltar}>
              Voltar
            </Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default NovoLivro
