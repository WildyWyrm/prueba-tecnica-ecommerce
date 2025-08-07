const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

app.use(express.json());

// Lista de productos 
const products = [
  { id: 1, name: 'Producto 1', price: 100 },
  { id: 2, name: 'Producto 2', price: 200 }
];

// Carrito en memoria (se reinicia si se reinicia el servidor)
let cart = [];

// GET /products hace que devuelva la lista de productos
app.get('/products', (req, res) => {
  res.json(products);
});

// POST /cart agrega un producto al carrito por su ID
app.post('/cart', (req, res) => {
  const { id } = req.body;
  const product = products.find(p => p.id === id); // Buscamos el producto por ID

  if (product) {
    cart.push(product); // Lo agregamos al carrito
    res.status(201).json({ message: 'Producto agregado al carrito' });
  } else {
    res.status(404).json({ message: 'Producto no encontrado' });
  }
});

// GET /cart devuelve los productos actualmente en el carrito
app.get('/cart', (req, res) => {
  res.json(cart);
});

// DELETE /cart/:id elimina un producto del carrito por ID (solo 1)
app.delete('/cart/:id', (req, res) => {
  const id = parseInt(req.params.id); // Convertimos el ID a número

  // Algunas verificacines en la consola
  console.log('ID a eliminar:', id);
  console.log('Carrito actual:', cart.map(p => p.id));

  // Buscamos la posición del primer producto con ese ID
  const index = cart.findIndex(p => p.id === id);

  if (index !== -1) {
    cart.splice(index, 1); // eliminamos ese producto del array
    res.json({ message: 'Producto eliminado del carrito' });
  } else {
    res.status(404).json({ message: 'Producto no encontrado en el carrito' });
  }
});

// Iniciar el servidor en el puerto 3001
app.listen(3001, () => console.log('API escuchando en puerto 3001'));
