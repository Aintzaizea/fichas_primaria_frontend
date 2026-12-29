import { useEffect, useState } from 'react';
import { obtenerFichas } from '../services/fichas.js'
import { obtenerMaterias } from '../services/materias.js'
import { Link } from 'react-router';

const Catalogo = () => {
    const [fichas, setFichas] = useState([]);
    const [materias, setMaterias] = useState([]);
    const [materia, setMateria] = useState('');
    const [nivel, setNivel] = useState('');
    const [error, setError] = useState('');

    // carga las asignaturas para el desplegable
    useEffect(() => {
        const cargarMaterias = async () => {
            try {
                const datos = await obtenerMaterias();
                setMaterias(datos);
            } catch (error) {
                console.error(error);
            }
        };

        cargarMaterias();
    }, []);

    // carga las fichas al entrar y cada vez que cambia un filtro
    useEffect(() => {
        const cargarFichas = async () => {
            try {
                const datos = await obtenerFichas(materia, nivel)
                setFichas(datos)
                setError('');
            } catch (error) {
                setError('No se han cargado las fichas');
                console.error(error);
            }
        }
        cargarFichas()
    }, [materia, nivel])

    return (
        <main className="catalogo">
            <header className="cabecera">
                <h1>Fichas</h1>
            </header>
            <section className="filtros">
                <label>
                    Asignatura
                    <select value={materia} onChange={(e) => setMateria(e.target.value)}>
                        <option value="">Todas</option>
                        {materias.map((m) => (
                            <option key={m.id} value={m.id}>
                                {m.nombre}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    Curso
                    <select value={nivel} onChange={(e) => setNivel(e.target.value)}>
                        <option value="">Todos</option>
                        <option value="1">1º EPO</option>
                        <option value="2">2º EPO</option>
                        <option value="3">3º EPO</option>
                    </select>
                </label>
            </section>

            {error && <p className="error">{error}</p>}
            {fichas.length === 0 && !error && (
                <p>Pronto tendremos más fichas.</p>
            )}

            <ul className="lista-fichas">
                {fichas.map((ficha) => (
                    <li key={ficha.id} className="ficha">
                        <h2> 
                            <Link to={`/fichas/${ficha.id}`}>{ficha.titulo}</Link>
                        </h2>
                        <p>{ficha.descripcion}</p>
                        <p>Curso: {ficha.nivel}º</p>
                    </li>
                ))}
            </ul>
        </main>
    );
};


export default Catalogo;