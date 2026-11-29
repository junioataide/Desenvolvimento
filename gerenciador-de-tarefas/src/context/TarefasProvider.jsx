import { useReducer } from 'react'
import TarefasContext from './TarefasContext.js'

function tarefasReducer(tarefas, acao) {
  switch (acao.type) {
    case 'adicionar':
      return [...tarefas, acao.tarefa]
    case 'alternar':
      return tarefas.map((tarefa) =>
        tarefa.id === acao.id
          ? { ...tarefa, concluida: !tarefa.concluida }
          : tarefa,
      )
    default:
      return tarefas
  }
}

function TarefasProvider({ children }) {
  const [tarefas, dispatch] = useReducer(tarefasReducer, [])

  function adicionarTarefa(nome) {
    dispatch({
      type: 'adicionar',
      tarefa: { id: crypto.randomUUID(), nome, concluida: false },
    })
  }

  function alternarTarefa(id) {
    dispatch({ type: 'alternar', id })
  }

  return (
    <TarefasContext.Provider value={{ tarefas, adicionarTarefa, alternarTarefa }}>
      {children}
    </TarefasContext.Provider>
  )
}

export default TarefasProvider
