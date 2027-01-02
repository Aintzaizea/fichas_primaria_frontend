import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import DOMPurify from 'dompurify';
import { obtenerFichaPorID } from '../services/fichas.js';

const Ficha = () => {
    const { id } = useParams(); //saca la ID de la url
    const [ficha, setFicha] = useState(null);
    const [error, setError] = useState('');


useEffect(() => {
    const cargarFicha = async () => {
        try {
            const datos = await obtenerFichaPorID(id)
            setFicha(datos)
        } catch (error) {
            setError("No se han cargado las fichas por ID")
            console.error(error);
        }
    }
    cargarFicha();
}, [id])

if (error) {
    return <p>{error}</p>;
  }

  if (!ficha) { //mientras carga aparece ese mensaje
    return <p>Cargando</p>;
  }

  return (
    <main className="ficha">
      <h1>{ficha.titulo}</h1>
      <p>{ficha.descripcion}</p>
      <p>Nivel: {ficha.nivel}º</p>

      <article //esto es lo del domPurify para evitar codigo malicioso en el HTML
        className="contenido"
        dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(ficha.contenido) }}
      />
    </main>
  );
};

export default Ficha;

