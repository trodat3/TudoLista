import { useState } from 'react';
import '../App.css';
import ItemTarefa from '../components/ItemTarefa.tsx';
import { useFavoritos } from '../context/Favoritos.tsx';

interface Tarefa {
  id: string,
  text: string,
  isDone: boolean,
  isFavorite: boolean
}

const PaginaTarefas = () => {
  const [inputNomeTarefa, setValorNomeTarefa] = useState("");
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const { adicionarFavorito, removerFavorito, eFavorito } = useFavoritos();

  const handleCriar = () => {
    if (inputNomeTarefa.trim() !== '') {
      const novaTarefa: Tarefa = {
        id: Math.random().toString(),
        text: inputNomeTarefa,
        isDone: false,
        isFavorite: false
      };
      setTarefas([...tarefas, novaTarefa]);
      setValorNomeTarefa('');
    }
  };

  const handleConcluir = (id: string) => {
    setTarefas(
      tarefas.map(tarefa =>
        tarefa.id === id ? { ...tarefa, isDone: !tarefa.isDone } : tarefa
      )
    );
  };

  const handleFavoritar = (id: string) => {
    const tarefa = tarefas.find(t => t.id === id);
    if (tarefa) {
      if (eFavorito(id)) {
        removerFavorito(id);
      } else {
        adicionarFavorito({ tarefa, onToggleConcluida: handleConcluir });
      }
      setTarefas(
        tarefas.map(t =>
          t.id === id ? { ...t, isFavorite: !t.isFavorite } : t
        )
      );
    }
  };

  return (
    <div className='flex flex-col items-center justify-center min-h-screen p-4'>
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Lista de Tarefas</h1>

        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Digite aqui a sua tarefa"
            value={inputNomeTarefa}
            onChange={(evento) => setValorNomeTarefa(evento.target.value)}
            className="border p-2"
          />

          <button
            onClick={handleCriar}
            className="p-2 bg-blue-500 text-white rounded"
          >
            Adicionar Tarefa
          </button>
        </div>

        <div className="space-y-2">
          {tarefas.map(tarefa => (
            <div key={tarefa.id} className="flex items-center space-x-2">
              <ItemTarefa 
                tarefa={tarefa} 
                onToggleConcluida={handleConcluir} 
              />
              <button
                onClick={() => handleFavoritar(tarefa.id)}
                className={`p-2 rounded ${eFavorito(tarefa.id) ? 'bg-yellow-500' : 'bg-gray-300'}`}
              >
                ⭐
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaginaTarefas;
