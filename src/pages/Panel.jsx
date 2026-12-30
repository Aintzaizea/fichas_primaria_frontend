import { useNavigate } from 'react-router';


const Panel = () => {
    const navigate = useNavigate()
    const usuario = JSON.parse(localStorage.getItem("usuario"))


const cerrarSesion = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("usuario")
    navigate("/login")
}

 return (
    <main className="panel">
      <h1>¡Hola {usuario.nombre}!</h1>
      <p>Tienes un rol de {usuario.rol}</p>
      <button onClick={cerrarSesion}>Cerrar sesión</button>
    </main>
  );
};

export default Panel;