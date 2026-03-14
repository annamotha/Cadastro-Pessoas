const STORAGE_KEY = "pessoas";

const defaultPessoas = [
  { id: 1, nome: "Maria", idade: 25, email: "maria@email.com" },
  { id: 2, nome: "João", idade: 30, email: "joao@email.com" },
];

function loadPessoas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...defaultPessoas];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [...defaultPessoas];
    return parsed;
  } catch {
    return [...defaultPessoas];
  }
}

function savePessoas(pessoas) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pessoas));
  } catch {
    // ignore write errors (e.g. storage full)
  }
}

let pessoas = loadPessoas();

export function listar() {
  // Return a new array reference so React state updates reliably
  return [...pessoas];
}

export function salvar(pessoa) {
  const novaPessoa = {
    id: pessoas.length + 1,
    ...pessoa,
  };

  pessoas.push(novaPessoa);
  savePessoas(pessoas);
}

export default pessoas;
