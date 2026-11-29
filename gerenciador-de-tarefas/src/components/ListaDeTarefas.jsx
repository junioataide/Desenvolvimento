import { useState } from 'react'
import { useTarefas } from '../context/useTarefas.js'
import Tarefa from './Tarefa.jsx'

const filtros = [
  { id: 'todas', rotulo: 'Todas' },
  { id: 'concluidas', rotulo: 'Concluídas' },
  { id: 'pendentes', rotulo: 'Pendentes' },
]

function ListaDeTarefas() {
  const [nome, setNome] = useState('')
  const [filtroAtivo, setFiltroAtivo] = useState('todas')
  const { tarefas, adicionarTarefa, alternarTarefa } = useTarefas()

  function adicionar(evento) {
    evento.preventDefault()
    const nomeLimpo = nome.trim()
    if (!nomeLimpo) return

    adicionarTarefa(nomeLimpo)
    setNome('')
  }

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtroAtivo === 'concluidas') return tarefa.concluida
    if (filtroAtivo === 'pendentes') return !tarefa.concluida
    return true
  })

  return (
    <section className="task-manager" aria-label="Lista de tarefas">
      <form className="task-form" onSubmit={adicionar}>
        <label className="visually-hidden" htmlFor="nova-tarefa">
          Nome da tarefa
        </label>
        <input
          id="nova-tarefa"
          type="text"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
          placeholder="Digite uma tarefa"
          autoComplete="off"
        />
        <button type="submit" disabled={!nome.trim()}>
          Adicionar
        </button>
      </form>

      <div className="filters" role="group" aria-label="Filtrar tarefas">
        {filtros.map((filtro) => (
          <button
            key={filtro.id}
            type="button"
            className={filtroAtivo === filtro.id ? 'filter-active' : ''}
            aria-pressed={filtroAtivo === filtro.id}
            onClick={() => setFiltroAtivo(filtro.id)}
          >
            {filtro.rotulo}
          </button>
        ))}
      </div>

      {tarefasFiltradas.length > 0 ? (
        <ul className="task-list">
          {tarefasFiltradas.map((tarefa) => (
            <Tarefa key={tarefa.id} tarefa={tarefa} aoAlternar={alternarTarefa} />
          ))}
        </ul>
      ) : (
        <p className="empty-message">
          {tarefas.length === 0 ? 'Nenhuma tarefa cadastrada.' : 'Nenhuma tarefa neste filtro.'}
        </p>
      )}
    </section>
  )
}

export default ListaDeTarefas
