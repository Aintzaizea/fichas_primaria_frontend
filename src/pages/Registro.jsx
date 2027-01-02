import { useState } from 'react';
import { useNavigate } from 'react-router';
import { registrarUsuario } from '../services/usuarios.js';

const Registro = () => {
    const [nombre, setNombre] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    const manejarEnvio = async (ev) => {
        ev.preventDefault()
        setError("")

        try {
            await registrarUsuario(nombre, email, password)
            //si va bien, al login para entrar con la cuenta nueva
            navigate("/login")
        } catch (error) {
            setError(error.message || "Error al registrar el usuario")
        }
    }

    return (
        <main className="login">
            <h1>Crear cuenta</h1>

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

                {error && <p className="error">{error}</p>}

                <button type="submit">Registrarse</button>
            </form>
        </main>
    );
};

export default Registro;
