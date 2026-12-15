import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './supabase'
import RotaProtegida from './components/RotaProtegida'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Livros from './pages/Livros'
import NovoLivro from './pages/NovoLivro'
import EditarLivro from './pages/EditarLivro'
import DetalhesLivro from './pages/DetalhesLivro'
import './App.css'

function App() {
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function verificarSessao() {
      const { data } = await supabase.auth.getSession()
      setSessao(data.session)
      setCarregando(false)
    }

    verificarSessao()

    const { data } = supabase.auth.onAuthStateChange((_evento, sessaoAtual) => {
      setSessao(sessaoAtual)
    })

    return () => {
      data.subscription.unsubscribe()
    }
  }, [])

  if (carregando) {
    return <p style={{ padding: '40px', fontSize: '18px' }}>Carregando sistema...</p>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <RotaProtegida sessao={sessao}>
              <Dashboard />
            </RotaProtegida>
          }
        />

        <Route
          path="/livros"
          element={
            <RotaProtegida sessao={sessao}>
              <Livros />
            </RotaProtegida>
          }
        />

        <Route
          path="/novolivro"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoLivro />
            </RotaProtegida>
          }
        />

        <Route
          path="/editarlivro/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarLivro />
            </RotaProtegida>
          }
        />

        <Route
          path="/detalheslivro/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <DetalhesLivro />
            </RotaProtegida>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
