import { useContext } from 'react'
import TarefasContext from './TarefasContext.js'

export function useTarefas() {
  const contexto = useContext(TarefasContext)
  return contexto
}
