import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const navegar = useNavigate()

  useEffect(() => {
    async function testarConexao() {
      const { data, error } = await supabase.auth.getSession()
      if (error) {
        console.log('Erro ao consultar o Supabase:', error.message)
      } else {
        console.log('Cliente Supabase inicializado!')
        if (data.session) {
          navegar('/dashboard')
        }
      }
    }
    testarConexao()
  }, [navegar])

  async function entrar(evento) {
    evento.preventDefault()

    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: senha,
    })

    if (error) {
      alert('E-mail ou senha incorretos: ' + error.message)
      return
    }

    navegar('/dashboard')
  }

  return (
    <div className="pagina-login">
      <form className="formulario-login" onSubmit={entrar}>
        <h1>Sistema de Gestão de Biblioteca</h1>
        <h2>Acesso ao Acervo</h2>

        <CampoTexto
          label="E-mail"
          tipo="email"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          placeholder="Digite seu e-mail"
        />

        <CampoTexto
          label="Senha"
          tipo="password"
          value={senha}
          onChange={(evento) => setSenha(evento.target.value)}
          placeholder="Digite sua senha"
        />

        <Botao type="submit">Entrar</Botao>
      </form>
    </div>
  )
}

export default Login
