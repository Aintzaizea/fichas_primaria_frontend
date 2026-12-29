const VITE_API_URL = import.meta.env.VITE_API_URL;


// función para pedir las materias a la API
export const obtenerMaterias = async () => {
    try {
        const respuesta = await fetch (`${VITE_API_URL}/api/materias`)
        if (!respuesta.ok)
            throw new Error("Error al tener las materias")
        const datos = await respuesta.json()
        return datos;
    } catch (error) {
        console.log("Error sl tener las materias", error);
        throw error;
    }
}

//al ser una asíncrona trabajamos try catch
//hacemos la llamda, si funciona, devolvemos los datos, si no, pues lanzamos el error pertinente