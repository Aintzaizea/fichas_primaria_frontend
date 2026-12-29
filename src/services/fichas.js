const VITE_API_URL = import.meta.env.VITE_API_URL

//nos devuelve todas las fichas
export const obtenerFichas = async (materia, nivel) => {
    try {
        const respuesta = await fetch(`${VITE_API_URL}/api/fichas?materia=${materia}&nivel=${nivel}`
    )  
    if (!respuesta.ok) {
        throw new Error ("Error al tener las fichas")
    }
    const datos = await respuesta.json()
    return datos
    } catch (error) {
        console.log("Error al tener las fichas", error);
        throw error
    }
}

//nos las devuelve por ID
export const obtenerFichaPorID = async (id) => {
    try {
    const respuesta = await fetch(`${VITE_API_URL}/api/fichas/${id}`);
    if (!respuesta.ok) {
      throw new Error('Error al obtener la ficha por ID');
    }
    const datos = await respuesta.json();
    return datos;
  } catch (error) {
    console.error('Error al obtener la ficha por ID', error);
    throw error;
  }
}

