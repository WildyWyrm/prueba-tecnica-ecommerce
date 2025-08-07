import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  const [products, setProducts] = useState([]);

  const [cart, setCart] = useState([]);

  // Cargar los productos y el carrito desde la API al iniciar la app
  useEffect(() => {
    // Traemos los productos desde el backend
    fetch('http://localhost:3001/products')
      .then(res => res.json())
      .then(setProducts); // Guardarlos en el estado

    // Traermos el carrito desde el backend
    fetch('http://localhost:3001/cart')
      .then(res => res.json())
      .then(setCart); // Guardarlos en el estado
  }, []);

  // Agregar un producto al carrito usando su ID
  const addToCart = (id) => {
    fetch('http://localhost:3001/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }) // Enviamos solo el ID
    }).then(() => {
      // Luego de agregar, actualizamos el carrito
      fetch('http://localhost:3001/cart')
        .then(res => res.json())
        .then(setCart);
    });
  };

  // Eliminar un producto del carrito por ID
  const removeFromCart = (id) => {
    console.log('Eliminar ID:', id); // Útil para debug
    fetch(`http://localhost:3001/cart/${id}`, {
      method: 'DELETE'
    }).then(() => {
      // Luego de eliminar, actualizamos el carrito
      fetch('http://localhost:3001/cart')
        .then(res => res.json())
        .then(setCart);
    });
  };

  // Algoritmo para encontrar la mejor combinación de productos
  // sin pasarse del presupuesto
  const findBestCombination = (products, budget) => {
    const n = products.length;
    let best = []; // Mejor combinación encontrada
    let bestTotal = 0; // Suma total de esa combinación

    // Funcion (DFS) que prueba todas las combinaciones posibles
    const dfs = (i, combo, total) => {
      if (total > budget) return; // Nos pasamos del presupuesto
      if (total > bestTotal) {
        bestTotal = total;
        best = [...combo]; // Guardamos mejor combinación
      }
      for (let j = i; j < n; j++) {
        dfs(j + 1, [...combo, products[j]], total + products[j].price);
      }
    };

    dfs(0, [], 0);
    return best;
  };

  // Llamamos al algoritmo con un dataset y presupuesto de $150
  const combo = findBestCombination([
    { id: 1, name: "Producto 1", price: 60 },
    { id: 2, name: "Producto 2", price: 100 },
    { id: 3, name: "Producto 3", price: 120 },
    { id: 4, name: "Producto 4", price: 70 }
  ], 150);

  // Renderizado en pantalla
  return (
    <div style={{ 
      padding: 20, 
      fontFamily: 'Arial, sans-serif', 
      maxWidth: 600, 
      margin: '0 auto' 
    }}>
      <h1>Productos</h1>
      {/* Mostrar lista de productos disponibles */}
      {products.map(p => (
        <div key={p.id} style={{ marginBottom: 10 }}>
          <b>{p.name}</b> - ${p.price}{' '}
          <button 
            onClick={() => addToCart(p.id)} 
            style={{ 
              cursor: 'pointer', 
              padding: '5px 10px', 
              marginLeft: 10, 
              backgroundColor: '#4CAF50', 
              color: 'white', 
              border: 'none', 
              borderRadius: 4 
            }}
          >
            Agregar al carrito
          </button>
        </div>
      ))}




      <h2>Carrito</h2>
      {/* Caja del carrito*/}
      <div style={{ 
        backgroundColor: '#24ADF3', 
        padding: 15, 
        borderRadius: 6, 
        boxShadow: '0 0 30px rgba(0,0,0,0.3)', 
        minHeight: 100 
      }}>
        {/* Carrito vacío si no hay productos */}
        {cart.length === 0 && <p>El carrito está vacío.</p>}

        {/* Mostrar productos del carrito */}
        {cart.map((item, i) => (
          <div 
            key={i} 
            style={{ 
              marginBottom: 8, 
              padding: 10, 
              border: '1px solid #1F242D', 
              borderRadius: 4, 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center' 
            }}
          >
            <span>{item.name} - ${item.price}</span>
            <button
              onClick={() => removeFromCart(item.id)}
              style={{ 
                cursor: 'pointer', 
                color: 'white', 
                backgroundColor: '#e53935',
                padding: '5px 10px', 
                borderRadius: 4 
              }}
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>


      <h2>Mejor combinación por $150</h2>
      {/* La mejor combinación encontrada*/}
      {combo.map(item => (
        <div key={item.id}>
          {item.name} - ${item.price}
        </div>
      ))}
    </div>
  );
}


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
