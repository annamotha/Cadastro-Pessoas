import Input from "./Input";

function InputField({ lista, values, handleChange }) {
  return (
    <>
      {lista.map((campo, index) => (
        <Input
          key={index}
          label={campo}
          name={campo}
          type="text"
          value={values[campo] || ""}
          onChange={handleChange}
        />
      ))}
    </>
  );
}

export default InputField;
