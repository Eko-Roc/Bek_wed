function Login() {
  return (
    <div className="login-container">
      <div className="login-box">

        <h1>Iniciar Sesión</h1>

        <input type="text" placeholder="Usuario" />

        <input type="password" placeholder="Contraseña" />

        <button>
          Ingresar
        </button>

      </div>
    </div>
  )
}

export default Login