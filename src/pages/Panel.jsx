import { useNavigate } from 'react-router';


const Panel = () => {
  const navigate = useNavigate()
  const usuario = JSON.parse(localStorage.getItem("usuario"))

  //cuando cerramos sesión se borra el token y el usuario
  const cerrarSesion = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("usuario")
    navigate("/login")
  }

  return (
    <main className="panel">
      <h1>¡Hola {usuario.nombree}!</h1>
      <button onClick={cerrarSesion}>Cerrar sesión</button>
    </main>
  );
};

export default Panel;