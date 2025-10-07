import { useFavoritos } from '../context/Favoritos.tsx';
import ItemTarefa from '../components/ItemTarefa.tsx';

const PaginaFavoritos = () => {
  const { favoritos } = useFavoritos();
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="space-y-4">
        <h2 className="text-3xl font-bold">Meus Favoritos</h2>
        {favoritos.length === 0 ? (
          <p>Você ainda não favoritou nenhum item.</p>
        ) : (
          <div className="space-y-2">
            {favoritos.map((item) => (
              <ItemTarefa 
                key={item.tarefa.id} 
                tarefa={item.tarefa} 
                onToggleConcluida={item.onToggleConcluida} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PaginaFavoritos;
