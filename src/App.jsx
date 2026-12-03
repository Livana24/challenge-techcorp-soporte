import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Nav } from "./Components/Nav";
import Footer from "./Components/Footer";
import { Home } from "./Components/Home/Home";
import RutaProtegida from "./Components/RutaProtegida";

const ProductosPage = lazy(() =>
  import("./pages/ProductosPage").then((m) => ({ default: m.ProductosPage }))
);
const CarritoPage = lazy(() =>
  import("./pages/CarritoPage").then((m) => ({ default: m.CarritoPage }))
);
const ProductoDetallePage = lazy(() =>
  import("./pages/ProductoDetallePage").then((m) => ({
    default: m.ProductoDetallePage,
  }))
);
const Cupon = lazy(() => import("./Components/Cupon"));
const Contacto = lazy(() => import("./Components/Contacto"));
const Login = lazy(() => import("./pages/Login"));
const Registro = lazy(() => import("./pages/Registro"));
const Panel = lazy(() => import("./pages/Panel"));

function App() {
  return (
    <>
      {/* El menú superior abarca todo el ancho */}
      <Nav />

      {/* Las rutas gestionan las páginas */}
      <Suspense fallback={<p>Cargando vista...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<ProductosPage />} />
          <Route path="/carrito" element={<CarritoPage />} />
          <Route path="/producto/:id" element={<ProductoDetallePage />} />
          <Route path="/cupones" element={<Cupon />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route
            path="/panel"
            element={
              <RutaProtegida rolesPermitidos={["admin"]}>
                <Panel />
              </RutaProtegida>
            }
          />
        </Routes>
      </Suspense>

      {/* El pie de página abarca todo el ancho */}
      <Footer />
    </>
  );
}

export default App;