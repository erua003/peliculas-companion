import { useState, useEffect } from "react"

function Peliculas() {

  const [peliculas, setPeliculas] = useState([])

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/posts")

      .then(respuesta => respuesta.json())

      .then(datos => {

        setPeliculas(datos.slice(0,5))

      })

  }, [])

  return (

    <div>

      <h1>Películas</h1>

      {peliculas.map(pelicula => (

        <div key={pelicula.id}>

          <h3>{pelicula.title}</h3>

        </div>

      ))}

    </div>

  )
}

export default Peliculas