function Tarefa({ tarefa, aoAlternar }) {
  return (
    <li className={`task-item${tarefa.concluida ? ' task-completed' : ''}`}>
      <label>
        <input
          type="checkbox"
          checked={tarefa.concluida}
          onChange={() => aoAlternar(tarefa.id)}
        />
        <span>{tarefa.nome}</span>
      </label>
    </li>
  )
}

export default Tarefa
