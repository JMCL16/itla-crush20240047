import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
//Importando Componentes
import Muro from "./components/Muro";
import Login from "./components/Login";
import Register from "./components/Register";
import CreateConfession from "./components/CreateConfession";

function App() {

  return (
    <BrowserRouter>
    <div className="app-container">
      
      <Routes>
        <Route path="/muro" element={<Muro/>}/>

          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Register />} />


          <Route path="/crear-confesion" element={<CreateConfession />} />

          {/* Esto es para redireccionar por defecto */}
          <Route path="/" element={<Navigate to="/muro" replace />} />

          <Route path="*" element={<h2>404 - Página no encontrada </h2>} />
      </Routes>
    </div>
    </BrowserRouter>
  )
}

export default App
