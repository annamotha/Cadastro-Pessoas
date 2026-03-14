import TabelaPessoa from "./LinhaPessoa";

function Lista({ pessoas, onAtualizar }) {
  return (
    <>
      <h1>Lista de pessoas</h1>
      <TabelaPessoa pessoas={pessoas} />
      <br />
      <button id="atualizar" onClick={onAtualizar}>
        Atualizar
      </button>
    </>
  );
}

export default Lista;
