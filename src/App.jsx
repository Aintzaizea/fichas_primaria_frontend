import {Routes, Route} from "react-router"
import Index from "./pages/Index.jsx"
import Catalogo from "./pages/Catalogo.jsx"
import Ficha from "./pages/Ficha.jsx"
import Login from "./pages/Login.jsx"
import Registro from "./pages/Registro.jsx"
import Panel from "./pages/Panel.jsx"
import RutaProtegida from "./components/RutaProtegida.jsx"


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/catalogo" element={<Catalogo />} />
      <Route path="/fichas/:id" element={<Ficha />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />
     <Route
        path="/panel"
        element={
          <RutaProtegida roles={["padre", "profesor", "editor", "admin"]}>
            <Panel />
          </RutaProtegida>
        }
      />
    </Routes>
  );
};

export default App
