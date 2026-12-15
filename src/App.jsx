import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Bienvenida from "./pages/Bienvenida";
import CatalogoPS5 from "./pages/CatalogoPS5";
import JuegoDetalles from "./pages/JuegoDetalles";
import InsertarJuego from "./pages/InsertarJuego";
import EditarJuego from "./pages/EditarJuego";
import InfoNegocio from "./pages/InfoNegocio";
import { AuthProvider } from "./AuthContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AppContent() {
  const showToast = (msg) => toast(msg);

  return (
    <div className="app-shell">
      <AuthProvider>
        <Header />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Bienvenida />} />
            <Route path="/ps5" element={<CatalogoPS5 showToast={showToast} />} />
            <Route
              path="/ps5/nuevo"
              element={<InsertarJuego showToast={showToast} />}
            />
            <Route
              path="/ps5/:id"
              element={<JuegoDetalles showToast={showToast} />}
            />
            <Route
              path="/ps5/:id/editar"
              element={<EditarJuego showToast={showToast} />}
            />
            <Route path="/info-negocio" element={<InfoNegocio />} />
          </Routes>
        </main>
        <ToastContainer position="bottom-right" autoClose={3000} />
      </AuthProvider>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
