import {Routes, Route} from "react-router"
import Index from "./pages/Index.jsx"
import Catalogo from "./pages/Catalogo.jsx"
import Ficha from "./pages/Ficha.jsx"


const App = () => {
 
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/catalogo" element={<Catalogo/>} />
      <Route path="/fichas/:id" element={<Ficha />} />
    </Routes>
  )
}

export default App
