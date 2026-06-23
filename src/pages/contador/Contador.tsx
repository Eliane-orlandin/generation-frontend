import { useState } from "react";

function Contador() {

const [valor, setValor] = useState(0);

  function handleClick() {
    setValor((v) => v + 1);
  }
  
  return (
    <div>
      <h1>Componente Contador</h1>
      <p>O valor atual é: {valor}</p>
      <button onClick={handleClick}>Adicionar +1</button>
    </div>
  )
}

export default Contador