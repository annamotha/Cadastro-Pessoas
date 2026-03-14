import { useState } from "react";
import InputField from "./InputField";

function Formulario({ lista, onSalvar }) {
  const [form, setForm] = useState({
    nome: "",
    idade: "",
    email: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const pessoa = {
      ...form,
      idade: Number(form.idade) || 0,
    };
    onSalvar(pessoa);
    setForm({ nome: "", idade: "", email: "" });
  };

  return (
    <>
      <h1>Formulario de cadastro de pessoas</h1>

      <form onSubmit={handleSubmit}>
        <InputField lista={lista} values={form} handleChange={handleChange} />
        <button type="submit"> Salvar </button>
      </form>
    </>
  );
}

export default Formulario;
