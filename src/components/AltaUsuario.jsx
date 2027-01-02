import { useState } from 'react';
import { crearUsuarioAdmin } from '../services/usuarios.js';

const AltaUsuario = () => {
    const [nombre, setNombre] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [rol, setRol] = useState('profesor')
    const [error, setError] = useState('')
    const [mensaje, setMensaje] = useState('')

    const manejarEnvio = async (ev) => {
        ev.preventDefault()
        setError("")
        setMensaje("")

        try {
            await crearUsuarioAdmin(nombre, email, password, rol)
            setMensaje("Usuario creado")
            //vaciamos el formulario
            setNombre("")
            setEmail("")
            setPassword("")
            setRol("profesor")
        } catch (error) {
            setError(error.message || "Error al crear el usuario")
        }
    }

    return (
        <section className="alta-usuario">
            <h2>Dar de alta un profesor o un editor</h2>

            <form onSubmit={manejarEnvio}>
                <input
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <select value={rol} onChange={(e) => setRol(e.target.value)}>
                    <option value="profesor">Profesor</option>
                    <option value="editor">Editor</option>
                </select>

                {error && <p className="error">{error}</p>}
                {mensaje && <p>{mensaje}</p>}

                <button type="submit">Crear usuario</button>
            </form>
        </section>
    );
};

export default AltaUsuario;
