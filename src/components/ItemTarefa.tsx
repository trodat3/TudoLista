export interface ItemTarefaProps {
  tarefa: {
    id: string;
    text: string;
    isDone: boolean;
    isFavorite: boolean;
  };
  onToggleConcluida: (id: string) => void;
}

function ItemTarefa({ tarefa, onToggleConcluida }: ItemTarefaProps) {
  return (
    <div
      onClick={() => onToggleConcluida(tarefa.id)}
      className={`p-2 border cursor-pointer ${tarefa.isDone ? 'line-through' : ''}`}
    >
      {tarefa.text}
    </div>
  );
}

export default ItemTarefa;
export type Interfaces = ItemTarefaProps;
