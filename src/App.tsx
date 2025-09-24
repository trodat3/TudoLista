import { Routes, Route, Navigate } from 'react-router-dom';
import Navegacao from './components/Navegacao.tsx';
import PaginaTarefas from './pages/Tarefas.tsx';
import PaginaFavoritos from './pages/Favoritos.tsx';
import './App.css';

const App = () => {
  return (
    <div className="container-app">
      <Navegacao />
      <div className="conteudo">
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<PaginaTarefas />} />
          <Route path="/favoritos" element={<PaginaFavoritos />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;