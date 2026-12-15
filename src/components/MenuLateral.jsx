import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import './MenuLateral.css'

function MenuLateral() {
  const navegar = useNavigate()

  function irParaDashboard() {
    navegar('/dashboard')
  }

  function irParaLivros() {
    navegar('/livros')
  }

  function irParaNovoLivro() {
    navegar('/novolivro')
  }

  async function sair() {
    const { error } = await supabase.auth.signOut()
    if (error) {
      alert('Erro ao sair do sistema: ' + error.message)
      return
    }
    navegar('/')
  }

  return (
    <aside className="menu-lateral">
      <h2>Navegação</h2>
      <ul>
        <li>
          <button type="button" className="link-menu" onClick={irParaDashboard}>
            Dashboard
          </button>
        </li>
        <li>
          <button type="button" className="link-menu" onClick={irParaLivros}>
            Acervo de Livros
          </button>
        </li>
        <li>
          <button type="button" className="link-menu" onClick={irParaNovoLivro}>
            Cadastrar Livro
          </button>
        </li>
      </ul>

      <button type="button" className="botao-sair" onClick={sair}>
        Sair
      </button>
    </aside>
  )
}

export default MenuLateral
