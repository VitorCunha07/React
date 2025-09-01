import { useState } from 'react'

interface userProps{
  nome: string,
  cargo: string
}

export default function App(){

  const [user, setUser] = useState<userProps>({
    nome: "visitante",
    cargo: ""
  })

  function handleLogin(){
    setUser({
      nome: "Vitor Cunha",
      cargo: "Programador"
    })
  }

  function handleLogOut(){
    setUser({
      nome: "visitante",
      cargo: ""
    })
  }

  return(
    <div>
      <h1>Conhecendo UseState</h1>
      <button onClick={handleLogin}>
        Entrar
      </button>

      <button onClick={handleLogOut}>
        Fazer logOut
      </button>
      <h4>Olá {user.nome}</h4>
      <strong>{user.cargo}</strong>
    </div>
  )
}

