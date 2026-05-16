function Login() {

  const iniciarSesion = () => {

    localStorage.setItem("usuario", "Maria")

    window.location.href = "/favoritos"
  }

  return (

    <div>

      <h1>Iniciar sesión</h1>

      <button onClick={iniciarSesion}>

        Entrar

      </button>

    </div>

  )
}

export default Login