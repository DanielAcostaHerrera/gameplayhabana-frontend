import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import ScrollToTop from "./components/ScrollToTop";

// ==========================================
// PÁGINAS GENERALES
// ==========================================

import Bienvenida from "./pages/Bienvenida";
import CarritoView from "./pages/CarritoView";

// ==========================================
// PÁGINAS PS5
// ==========================================

import CatalogoPS5 from "./pages/CatalogoPS5";
import JuegoDetalles from "./pages/JuegoDetalles";
import InsertarJuego from "./pages/InsertarJuego";
import EditarJuego from "./pages/EditarJuego";

// ==========================================
// PÁGINAS PC
// ==========================================

import CatalogoPC from "./pages/CatalogoPC";
import JuegoDetallesPC from "./pages/JuegoDetallesPC";
import InsertarJuegoPC from "./pages/InsertarJuegoPC";
import EditarJuegoPC from "./pages/EditarJuegoPC";

// ==========================================
// PÁGINAS ACCESORIOS
// ==========================================

import CatalogoAccesorios from "./pages/CatalogoAccesorios";
import AccesorioDetalles from "./pages/AccesorioDetalles";
import InsertarAccesorio from "./pages/InsertarAccesorio";
import EditarAccesorio from "./pages/EditarAccesorio";

// ==========================================
// PROVIDERS
// ==========================================

import { AuthProvider } from "./AuthContext";
import { CartProvider } from "./context/CartProvider";

// ==========================================
// NOTIFICACIONES
// ==========================================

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


              {/* ==================================
                  INICIO
              ================================== */}

              <Route
                path="/"
                element={<Bienvenida />}
              />


              {/* ==================================
                  CATÁLOGO PS5
              ================================== */}

              <Route
                path="/ps5"
                element={
                  <CatalogoPS5
                    showToast={showToast}
                  />
                }
              />


              <Route
                path="/ps5/nuevo"
                element={
                  <InsertarJuego
                    showToast={showToast}
                  />
                }
              />


              <Route
                path="/ps5/:id"
                element={
                  <JuegoDetalles
                    showToast={showToast}
                  />
                }
              />


              <Route
                path="/ps5/:id/editar"
                element={
                  <EditarJuego
                    showToast={showToast}
                  />
                }
              />



              {/* ==================================
                  CATÁLOGO PC
              ================================== */}

              <Route
                path="/pc"
                element={
                  <CatalogoPC
                    showToast={showToast}
                  />
                }
              />


              <Route
                path="/pc/nuevo"
                element={
                  <InsertarJuegoPC
                    showToast={showToast}
                  />
                }
              />


              <Route
                path="/pc/:id"
                element={
                  <JuegoDetallesPC
                    showToast={showToast}
                  />
                }
              />


              <Route
                path="/pc/:id/editar"
                element={
                  <EditarJuegoPC
                    showToast={showToast}
                  />
                }
              />



              {/* ==================================
                  CATÁLOGO ACCESORIOS
              ================================== */}

              <Route
                path="/accesorios"
                element={
                  <CatalogoAccesorios
                    showToast={showToast}
                  />
                }
              />


              <Route
                path="/accesorios/nuevo"
                element={
                  <InsertarAccesorio
                    showToast={showToast}
                  />
                }
              />


              <Route
                path="/accesorios/:id"
                element={
                  <AccesorioDetalles
                    showToast={showToast}
                  />
                }
              />


              <Route
                path="/accesorios/:id/editar"
                element={
                  <EditarAccesorio
                    showToast={showToast}
                  />
                }
              />



              {/* ==================================
                  CARRITO
              ================================== */}

              <Route
                path="/carrito"
                element={
                  <CarritoView
                    showToast={showToast}
                  />
                }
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

      <ScrollToTop />

      <AppContent />

    </BrowserRouter>
  );

}