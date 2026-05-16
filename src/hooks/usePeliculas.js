import { useEffect, useState } from "react"

function usePeliculas() {

  const [peliculas, setPeliculas] = useState([])

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/posts")

      .then(respuesta => respuesta.json())

      .then(datos => {

        setPeliculas(datos.slice(0,5))

      })

  }, [])

  return peliculas
}

export default usePeliculas