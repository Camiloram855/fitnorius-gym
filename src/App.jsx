// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from "react-router-dom";
import { lazy, Suspense, useLayoutEffect } from "react";

import { LoadingProvider, LoaderLogo } from "./components/GlobalLoader";
import Catalog from "./pages/Catalog";
import { CartProvider } from "./pages/CartContext";
import { AuthProvider, useAuth } from "./pages/AuthContext";
const Landing = lazy(() => import("./pages/Landing"));
const Promociones = lazy(() => import("./pages/Promociones"));
const GuiaAnatomica = lazy(() => import("./pages/GuiaAnatomica"));

// 🔄 Nuevo componente global para controlar el scroll en TODAS las rutas
function ScrollToTopOnRouteChange() {
  
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}


function GuideRoute() {
  const { user, canReadGuide, initializing } = useAuth();
  if (initializing) {
    return <div className="min-h-screen bg-black"><LoaderLogo /></div>;
  }
  if (!user) {
    return <Navigate to="/login" state={{ fromGuide: true }} replace />;
  }
  if (!canReadGuide) {
    return (
      <main className="min-h-screen bg-[#100b18] px-6 py-16 text-center text-white">
        <h1 className="text-2xl font-bold">Tu cuenta no tiene acceso a la guía</h1>
        <Link to="/" className="mt-5 inline-block text-violet-200 underline">Volver al catálogo</Link>
      </main>
    );
  }
  return <GuiaAnatomica />;
}

function AppContent() {
  return (
    <>
      <ScrollToTopOnRouteChange /> {/* 👈 Aquí se aplica a TODA la app */}

      <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center"><LoaderLogo /></div>}>
      <Routes>
        {/* Ruta de la landing page */}
        <Route
          path="/landing"
          element={
            <Landing />
          }
        />

        {/* Ruta de la guía anatómica interactiva (frontend editorial) */}
        <Route
          path="/guia-anatomica"
          element={
            <GuideRoute />
          }
        />

        {/* Ruta principal: el catálogo */}
        <Route path="/*" element={<Catalog />} />

        {/* Ruta de promociones: necesita carrito para "Añadir al carrito" */}
        <Route
          path="/promociones"
          element={
            <CartProvider>
              <Promociones />
            </CartProvider>
          }
        />
      </Routes>
      </Suspense>
    </>
  );
}

function App() {
  return (
    <Router>
      <LoadingProvider>
        <AuthProvider><AppContent /></AuthProvider>
      </LoadingProvider>
    </Router>
  );
}

export default App;
