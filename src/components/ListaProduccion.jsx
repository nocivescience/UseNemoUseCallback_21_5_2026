import React from 'react';

// Envolvemos el componente en React.memo antes de exportarlo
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

// Le damos un "displayName" para que en las React DevTools se lea bien el nombre
ListaProductos.displayName = 'ListaProductos';

export default ListaProductos;