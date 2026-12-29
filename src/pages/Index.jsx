import { useEffect, useState } from "react"
import { obtenerMaterias } from "../services/materias.js"
import { Link } from "react-router"

const Index = () => {
    const [materias, setMaterias] = useState([]) //aquí se irán cargando las materias
    const [error, setError] = useState("")

    //haz algo cuando se carguen las cosas en la pantalla
    useEffect(() => {
        const cargarMaterias = async () => {
            try {
                const datos = await obtenerMaterias()
                setMaterias(datos)
            } catch (error) {
                setError("No se cargan las asignaturas")
                console.error(error)
            }
        }
        cargarMaterias()
    }, []) // el [] es al cargar la pantalla, no en cada pintado

    return (
        <main className="inicio">
            <header className="cabecera">
                <h1>Fichas Primaria</h1>
            </header>
            
            <Link to="/catalogo">Ver todas las fichas</Link> 

            <section className="materias">
                <h2>Asignaturas</h2>
                {error && <p className="error">{error}</p>}

                <ul className="lista-materias">
                    {materias.map((materia) => (
                        <li
                            key={materia.id} //la id unica de cada tarjeta para que React distinga y no de error
                            className="materia"
                            style={{
                                backgroundColor: materia.color,

                            }}
                        >
                            <h3>{materia.nombre}</h3>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}

export default Index