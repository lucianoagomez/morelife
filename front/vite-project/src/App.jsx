import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './Footer/Footer.jsx'
import NotFound from './components/NotFound/NotFound';

import ProtectedRoute from './components/Layout/ProtectedRoute.jsx';

import Home from './views/Home/Home.jsx'
import Register from './views/Register/Register.jsx';
import Especialidades from './views/Especialidades/Especialidades.jsx';
import Nosotros from './views/Nosotros/Nosotros.jsx';
import Contacto from './views/Contacto/Contacto.jsx';
import Login from './views/Login/Login.jsx';
import MisTurnos from './views/Mis Turnos/MisTurnos.jsx';
import NuevoTurno from './views/NuevoTurno/NuevoTurno.jsx';


function App() {
  return (
    <> 
      <Navbar /> 
      
      <Routes>
  
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/especialidades" element={<Especialidades />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/turnos" element={<Login />} />

        <Route 
          path="/mis-turnos" 
          element={
            <ProtectedRoute>
              <MisTurnos />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/nuevo-turno" 
          element={
            <ProtectedRoute>
              <NuevoTurno />
            </ProtectedRoute>
          } 
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;