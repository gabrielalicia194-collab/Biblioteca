import './Botao.css'

function Botao({ children, type = 'submit', onClick, variant = 'primary' }) {
  return (
    <button
      type={type}
      className={`botao botao-${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Botao
