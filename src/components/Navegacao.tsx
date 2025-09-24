import { Link } from 'react-router-dom';
import './Navegacao.css';

const Navegacao = () => {
  return (
    <nav className="navegacao">
      <Link to="/home">Tarefas</Link>
      <Link to="/favoritos">Favoritos</Link>
    </nav>
  );
};

export default Navegacao;