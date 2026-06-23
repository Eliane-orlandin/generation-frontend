import { useState } from "react"
import Home from "../home/Home"

function Login() {

  const [estaLogado, setEstaLogado] = useState(false);


  return (
    <>
      {estaLogado ?
        (
          <Home
            titulo="Componente Home"
            texto="Exibindo o componente Home"
          />
        )
        :
        (
          < div >
            <h1>Componente Login</h1>
            <button onClick={() => setEstaLogado(true)}>Entrar</button>
          </div >
        )
      }
    </>
  )
}

export default Login