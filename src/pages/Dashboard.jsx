import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'

function Dashboard() {
  const [totalLivros, setTotalLivros] = useState(0)
  const [totalCategorias, setTotalCategorias] = useState(0)
  const [totalEditoras, setTotalEditoras] = useState(0)

  useEffect(() => {
    async function carregarIndicadores() {
      const { data, error } = await supabase.from('livros').select('*')

      if (!error && data) {
        setTotalLivros(data.length)
        const categoriasUnicas = new Set(data.map((item) => item.categoria))
        const editorasUnicas = new Set(data.map((item) => item.editora))
        setTotalCategorias(categoriasUnicas.size)
        setTotalEditoras(editorasUnicas.size)
      }
    }

    carregarIndicadores()
  }, [])

  return (
    <PaginaLayout>
      <h2 style={{ fontSize: '28px', color: '#1e3a5f', marginBottom: '8px' }}>
        Painel Geral da Biblioteca
      </h2>
      <p style={{ color: '#4b5563', fontSize: '16px' }}>
        Bem-vindo ao sistema de controle e catalogação de obras.
      </p>

      <div className="indicadores">
        <CartaoIndicador titulo="Total de Livros" valor={totalLivros} />
        <CartaoIndicador titulo="Categorias Ativas" valor={totalCategorias} />
        <CartaoIndicador titulo="Editoras Cadastradas" valor={totalEditoras} />
      </div>

      <div className="secao-resumo">
        <h3>Gerenciamento do Acervo</h3>
        <p>
          Utilize o menu lateral para consultar o catálogo completo, visualizar detalhes das obras,
          cadastrar novos exemplares ou atualizar informações existentes no banco de dados.
        </p>
      </div>
    </PaginaLayout>
  )
}

export default Dashboard
