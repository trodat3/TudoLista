import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Interfaces, ItemTarefaProps } from '../components/ItemTarefa';
import ItemTarefa from '../components/ItemTarefa';

interface InterfaceFavoritos{
    favoritos: Interfaces[];
    adicionarFavorito: (Item: ItemTarefaProps) => void;
    removerFavorito: (id:string) => void;
    eFavorito: (id:string) => boolean;
}

const favoritosContexto = createContext<InterfaceFavoritos | undefined>(undefined);

export const ProvedorDeFavoritos: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [favoritos, setFavoritos] = useState<Interfaces[]>([]);

    const adicionarFavorito = (item: Interfaces) => {
        setFavoritos((favoritosAnteriores) => [...favoritosAnteriores, item]);
    };

    const removerFavorito = (id: string) => {
        setFavoritos((favoritosAnteriores) => favoritosAnteriores.filter(({tarefa}) => tarefa.id !== id));
    };

    const eFavorito = (id: string): boolean => {
        return favoritos.some(({tarefa}) => tarefa.id === id);
    };

    return (
        <favoritosContexto.Provider value={{ favoritos, adicionarFavorito, removerFavorito, eFavorito }}>
            {children}
        </favoritosContexto.Provider>
    );
};

export const useFavoritos = () => {
    const contexto = useContext(favoritosContexto);
    if (!contexto) {
        throw new Error('useFavoritos deve ser usado dentro de um ProvedorDeFavoritos');
    }
    return contexto;
};