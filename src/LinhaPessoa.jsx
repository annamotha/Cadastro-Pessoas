function TabelaPessoa({ pessoas }) {
  return (
    <table border={1}>
      <thead>
        <tr>
          <th>nome</th>
          <th>idade</th>
          <th>email</th>
        </tr>
      </thead>
      <tbody>
        {pessoas.map((pessoa) => (
          <LinhaPessoa key={pessoa.id} pessoa={pessoa} />
        ))}
      </tbody>
    </table>
  );
}

function LinhaPessoa({ pessoa }) {
  return (
    <tr>
      <td>{pessoa.nome}</td>
      <td>{pessoa.idade}</td>
      <td>{pessoa.email}</td>
    </tr>
  );
}

export default TabelaPessoa;
