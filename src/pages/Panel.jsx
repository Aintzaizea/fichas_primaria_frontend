import { useNavigate } from 'react-router';
import AltaUsuario from '../components/AltaUsuario.jsx';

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
      <h1>¡Hola {usuario.nombre}!</h1>
      <button onClick={cerrarSesion}>Cerrar sesión</button>

      {/* el admin puede dar de alta profesores y editores */}
      {usuario.rol === "admin" && <AltaUsuario />}
    </main>
  );
};

export default Panel;
