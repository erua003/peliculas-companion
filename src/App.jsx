import { Routes, Route, Link, Navigate } from "react-router-dom"

import Inicio from "./paginas/Inicio"
import Peliculas from "./paginas/Peliculas"
import DetallePelicula from "./paginas/DetallePelicula"
import Favoritos from "./paginas/Favoritos"
import Perfil from "./paginas/Perfil"
import Contacto from "./paginas/Contacto"
import Login from "./paginas/Login"

function RutaProtegida({ children }) {

  const usuario = localStorage.getItem("usuario")

  return usuario ? children : <Navigate to="/login" />
}

function App() {

  return (
    <>

      <nav style={{padding:"20px"}}>

        <Link to="/">Inicio</Link> |{" "}

        <Link to="/peliculas">Películas</Link> |{" "}

        <Link to="/favoritos">Favoritos</Link> |{" "}

        <Link to="/perfil">Perfil</Link> |{" "}

        <Link to="/contacto">Contacto</Link>

      </nav>

      <Routes>

        <Route path="/" element={<Inicio />} />

        <Route path="/peliculas" element={<Peliculas />} />

        <Route path="/detalle/:id" element={<DetallePelicula />} />

        <Route path="/contacto" element={<Contacto />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/favoritos"
          element={
            <RutaProtegida>
              <Favoritos />
            </RutaProtegida>
          }
        />

        <Route
          path="/perfil"
          element={
            <RutaProtegida>
              <Perfil />
            </RutaProtegida>
          }
        />

      </Routes>

    </>
  )
}

export default App
