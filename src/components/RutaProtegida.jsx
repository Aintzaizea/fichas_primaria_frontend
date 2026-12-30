import { Navigate } from "react-router"

const RutaProtegida = ({children}) => {

    //busca el token guardado en el localstorage
    const token = localStorage.getItem("token")
    //busca el usuario y lo parsea para convertir a objeto
    const usuario = JSON.parse(localStorage.getItem("usuario"))

    //si no has iniciado sesión, al login
    if (!token || !usuario)  {
        return <Navigate to="/login"/>
    }
    //si no eres admon, a la portada
    if (usuario.rol !=="admin") {
        return <Navigate to="/" />
    }
    //todo bien? enseña la página
    return children
  
}

export default RutaProtegida
