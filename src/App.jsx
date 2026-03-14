import './App.css';
import Formulario from './Formulario';
import Lista from './Lista';
import { useState } from 'react';
import { listar, salvar } from './Pessoas';

function App() {
  const lista = ['nome', 'idade', 'email'];

  const [pessoas, setPessoas] = useState(listar());

  const handleSalvar = (pessoa) => {
    salvar(pessoa);
    setPessoas(listar());
  };

  const handleAtualizar = () => {
    setPessoas(listar());
  };

  return (
    <div className="App">
      <Formulario lista={lista} onSalvar={handleSalvar} />
      <Lista pessoas={pessoas} onAtualizar={handleAtualizar} />
    </div>
  );
}

export default App;
