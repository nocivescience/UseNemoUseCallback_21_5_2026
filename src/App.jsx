import React, { useState, useCallback } from "react";

// Colocamos el hijo directamente aquí arriba
const ListaProductos = React.memo(({ productos, alSeleccionar }) => {
  console.log("🟢 ListaProductos: Renderizando (Solo si cambian las props)");
  return (
    <ul>
      {productos.map(prod => (
        <li key={prod.id}>
          {prod.nombre} {' '}
          <button onClick={() => alSeleccionar(prod.id)}>Seleccionar</button>
        </li>
      ))}
    </ul>
  );
});
ListaProductos.displayName = 'ListaProductos';

// Tu componente padre se queda igual abajo
export default function App() {
  const [contador, setContador] = useState(0);
  const [productos] = useState([
    { id: 1, nombre: 'Laptop Gamer' },
    { id: 2, nombre: 'Teclado Mecánico' },
    { id: 3, nombre: 'Monitor 4K' }
  ]);

  const manejarSeleccion = useCallback((id) => {
    console.log(`Producto seleccionado con ID: ${id}`);
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Mi Tienda Optimizada</h1>
      <h2>Contador de Clics: {contador}</h2>
      <button onClick={() => setContador(contador + 1)}>Incrementar Contador</button>
      <hr />
      <h3>Catálogo de Productos</h3>
      <ListaProductos productos={productos} alSeleccionar={manejarSeleccion} />
    </div>
  );
}