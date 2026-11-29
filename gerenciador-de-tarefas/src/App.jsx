import TarefasProvider from './context/TarefasProvider.jsx'
import ListaDeTarefas from './components/ListaDeTarefas.jsx'
import './App.css'

function App() {
  return (
    <TarefasProvider>
      <main className="app">
        <h1>Gerenciador de Tarefas</h1>
        <ListaDeTarefas />
      </main>
    </TarefasProvider>
  )
}

export default App
