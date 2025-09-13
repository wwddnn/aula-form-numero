import { useState } from "react";

type FormData = {
  salary?: number // um atributo para cada input do formulário // tem ? porque no começo o salary é undefined mas quando começa a digitar vira number
}

function App() {

  const [formData, setFormData] = useState<FormData>({});

  function handleInputChange(event: any) {
    const name = event.target.name;
    const value = event.target.value;
    setFormData({...formData, [name]: value});
  }

  function handleSubmit(event: any) {
    event.preventDefault();
    console.log(formData.salary || 0); // valor que será enviado no botão do formulário
  }

  return (
    <form onSubmit={handleSubmit}>
      <input 
        name="salary" // nome do atributo do FormData
        value={formData.salary || ""} // para onde irá o valor do input // pode ser um valor ou pode ser vazio, isso tira o erro do console
        type="text"
        placeholder="Digite um número"
        onChange={handleInputChange}
      />
      <button type="submit">Enviar</button>
    </form>
  )
}

export default App
