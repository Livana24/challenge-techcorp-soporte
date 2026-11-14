import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSearch } from "../Components/context/SearchContext"; // <-- Ruta corregida
import { formatCurrency } from "../utils/formatCurrency";

export const ProductosPage = () => {
  const { busqueda } = useSearch();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/productos.json')
      .then((res) => res.json())
      .then((data) => {
        setProductos(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al cargar los productos:", error);
        setLoading(false);
      });
  }, []);

  const productosFiltrados = productos.filter((producto) => {
    const nombreO = producto.title || producto.nombre || "";
    return nombreO.toLowerCase().includes(busqueda.toLowerCase());
  });

  if (loading) {
    return <p>Cargando catálogo de productos...</p>;
  }

  return (
    <main className="productos-container">
      <h2>Catálogo de Productos</h2>

      {productosFiltrados.length === 0 ? (
        <p>No se encontraron productos para "{busqueda}".</p>
      ) : (
        <div className="grid-productos">
          {productosFiltrados.map((prod) => (
            <div key={prod.id} className="producto-card">
              <img 
                src={prod.image || prod.imagen} 
                alt={prod.title || prod.nombre} 
                style={{ width: "150px", height: "150px", objectFit: "cover" }}
              />
              <h3>{prod.title || prod.nombre}</h3>
              <p>{formatCurrency(prod.price)}</p>
              
              <Link to={`/producto/${prod.id}`}>Ver detalle</Link>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};