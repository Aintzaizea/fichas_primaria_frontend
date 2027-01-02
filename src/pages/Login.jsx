import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { iniciarSesion } from '../services/usuarios.js';

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    const manejarEnvio = async (ev) => {
        ev.preventDefault()
        setError("")

        try {
            const datos = await iniciarSesion(email, password)
            //guardamos el token y el usuario para mantener la sesión
            localStorage.setItem("token", datos.token)
            localStorage.setItem("usuario", JSON.stringify(datos.usuario))
            navigate("/panel")
        } catch (error) {
            setError(error.message || "Error al iniciar sesión")
        }
    }
    return (
        <main className="login">
            <h1>Iniciar sesión</h1>

            <form onSubmit={manejarEnvio}>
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

                <button type="submit">Entrar</button>
            </form>

            <p>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
        </main>
    );
}

export default Login;