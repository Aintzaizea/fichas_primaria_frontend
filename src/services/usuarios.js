const VITE_API_URL = import.meta.env.VITE_API_URL;

//iniciamos sesión
//post porque enviamos un JSON a través del BODY
export const iniciarSesion = async (email, password) => {
    try {
        const respuesta = await fetch(`${VITE_API_URL}/api/usuarios/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const datos = await respuesta.json()
        if (!respuesta.ok) {
            throw new Error(datos.error || "Error al iniciar la sesión")
        }
        //si va bien nos devuelve el token y los datos del usuario
        return datos;
    } catch (error) {
        console.error('Error al iniciar sesión:', error)
        throw error;
    }
}

//registramos un padre o madre nuevo
export const registrarUsuario = async (nombre, email, password) => {
    try {
        const respuesta = await fetch(`${VITE_API_URL}/api/usuarios/registro`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, email, password })
        });

        const datos = await respuesta.json()
        if (!respuesta.ok) {
            throw new Error(datos.error || "Error al registrar el usuario")
        }
        //si va bien nos devuelve el usuario creado
        return datos;
    } catch (error) {
        console.error('Error al registrar el usuario:', error)
        throw error;
    }
}

//el admin da de alta a un profesor o a un editor
export const crearUsuarioAdmin = async (nombre, email, password, rol) => {
    try {
        //el token va en la cabecera para que el backend sepa que eres admin
        const token = localStorage.getItem("token")
        const respuesta = await fetch(`${VITE_API_URL}/api/usuarios`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ nombre, email, password, rol })
        });

        const datos = await respuesta.json()
        if (!respuesta.ok) {
            throw new Error(datos.error || "Error al crear el usuario")
        }
        //si va bien nos devuelve el usuario creado
        return datos;
    } catch (error) {
        console.error('Error al crear el usuario:', error)
        throw error;
    }
}