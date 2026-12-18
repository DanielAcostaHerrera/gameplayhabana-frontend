import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";

import Bienvenida from "./pages/Bienvenida";
import CatalogoPS5 from "./pages/CatalogoPS5";
import JuegoDetalles from "./pages/JuegoDetalles";
import InsertarJuego from "./pages/InsertarJuego";
import EditarJuego from "./pages/EditarJuego";
import InfoNegocio from "./pages/InfoNegocio";
import CarritoView from "./pages/CarritoView";

import { AuthProvider } from "./AuthContext";
import { CartProvider } from "./context/CartProvider";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ==========================================
// CONTENIDO PRINCIPAL
// ==========================================

function AppContent() {
  const showToast = (msg) => toast(msg);

  return (
    <div className="app-shell">

      <AuthProvider>

        <CartProvider>

          <Header />

          <main className="app-main">

            <Routes>

              {/* INICIO */}

              <Route
                path="/"
                element={<Bienvenida />}
              />

              {/* CATÁLOGO PS5 */}

              <Route
                path="/ps5"
                element={
                  <CatalogoPS5 showToast={showToast} />
                }
              />

              {/* INSERTAR JUEGO */}

              <Route
                path="/ps5/nuevo"
                element={
                  <InsertarJuego showToast={showToast} />
                }
              />

              {/* DETALLES DEL JUEGO */}

              <Route
                path="/ps5/:id"
                element={
                  <JuegoDetalles showToast={showToast} />
                }
              />

              {/* EDITAR JUEGO */}

              <Route
                path="/ps5/:id/editar"
                element={
                  <EditarJuego showToast={showToast} />
                }
              />

              {/* CARRITO */}

              <Route
                path="/carrito"
                element={
                  <CarritoView showToast={showToast} />
                }
              />

              {/* INFORMACIÓN DEL NEGOCIO */}

              <Route
                path="/info-negocio"
                element={<InfoNegocio />}
              />

            </Routes>

          </main>

          <ToastContainer
            position="bottom-right"
            autoClose={3000}
          />

        </CartProvider>

      </AuthProvider>

    </div>
  );
}

// ==========================================
// APP
// ==========================================

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
