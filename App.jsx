import { useState } from 'react'
import './PainelIdade.css'

function App() {
  const [form, setForm] = useState({
    nome: '',
    idade: '',
  })

  function handleSubmit(e) {
    e.preventDefault()
    console.log(form)
    const idadeNumerica = Number(form.idade)

    if (idadeNumerica < 18 && idadeNumerica > 0) {
      alert('Você é menor de idade')
    } else if (idadeNumerica >= 18) {
      alert('Você é maior de idade')
    } else {
      alert('Idade inválida')
    }

    setForm({ nome: '', idade: '' })
  }

  return (
    <main className='container-checklist'>
      <section className='card-formulario'>
        <h1 className='titulo'>Conferidor de Faixa Etaria</h1>
        <p className='descricao'>
          Este painel usa o nome Gabriel Rodrigues de Andrade e a idade informada para verificar se a pessoa ja atingiu a maioridade.
        </p>
        <p className='descricao'>
          A regra permanece simples: valores entre 1 e 17 retornam menor de idade, 18 ou mais retornam maior de idade, e qualquer valor invalido gera alerta de erro.
        </p>

      <form onSubmit={handleSubmit}>
          <label htmlFor='nome' className='rotulo'>
            Gabriel Rodrigues de Andrade
          </label>
          <input
            id='nome'
            className='campo'
            placeholder='Gabriel Rodrigues de Andrade'
            value={form.nome}
            onChange={(e) => setForm({ ...form, nome: e.target.value })}
          />

          <label htmlFor='idade' className='rotulo'>
            Idade
          </label>
          <input
            id='idade'
            className='campo'
            placeholder='Digite sua idade'
            value={form.idade}
            onChange={(e) => setForm({ ...form, idade: e.target.value })}
          />

          <button type='submit' className='botao-enviar'>
            Verificar agora
          </button>
        </form>
      </section>
    </main>
  )
}

export default App
