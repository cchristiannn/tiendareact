import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthProvider';
import { CarritoProvider } from './context/CarritoProvider';
import Layout from './Componentes/Layout/Layout';
import RutaProtegida from './Componentes/Auth/RutaProtegida';
import Inicio from './Paginas/Inicio';
import Productos from './Paginas/Productos';
import Nosotros from './Paginas/Nosotros';
import Carrito from './Paginas/Carrito';
import Login from './Paginas/Login';
import Registro from './Paginas/Registro';
import Perfil from './Paginas/Perfil';
import { Spinner } from './Componentes/Comunes/Spinner/Spinner';
import NoEncontrada from './Paginas/NoEncontrada';
import './App.css';

const Admin = lazy(() => import('./Paginas/Admin'));

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CarritoProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/productos" element={<Productos />} />
              <Route path="/nosotros" element={<Nosotros />} />
              <Route path="/carrito" element={<Carrito />} />
              <Route path="/login" element={<Login />} />
              <Route path="/registro" element={<Registro />} />
              <Route path="/perfil" element={<RutaProtegida><Perfil /></RutaProtegida>} />
              <Route path="/admin" element={<RutaProtegida soloAdmin><Suspense fallback={<Spinner />}><Admin /></Suspense></RutaProtegida>} />
              <Route path="*" element={<NoEncontrada />} />
            </Routes>
          </Layout>
        </CarritoProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
