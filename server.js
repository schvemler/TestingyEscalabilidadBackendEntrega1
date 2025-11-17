require('dotenv').config(); 
const express = require('express');
const mongoose = require('mongoose');
const exphbs = require('express-handlebars');
const path = require('path');
const { errorHandler } = require('./middlewares/errorHandler'); 

const app = express();
const port = process.env.PORT || 3000; 
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ReentregafinalBackend2';
mongoose.connect(MONGO_URI)
 .then(() => console.log('Conectado a MongoDB con Mongoose'))
 .catch(err => {
  console.error(' Error al conectar a MongoDB:', err);
    // Termina el proceso si no se conecta a la DB
  process.exit(1); 
 });
app.engine('.handlebars', exphbs.engine({
  defaultLayout: 'main',
  // Asegura que los helpers estén bien definidos
  helpers: {
    eq: (a, b) => a === b,
   range: (start, end) => {
      let result = [];
      for (let i = start; i <= end; i++) {
        result.push(i);
      }
      return result;
    }
  }
}));
app.set('view engine', '.handlebars');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
const productosRoutes = require('./routes/productos');
const cartsRoutes = require('./routes/carts');
const viewsRoutes = require('./routes/views');
const authRoutes = require('./routes/auth');
app.use('/api/productos', productosRoutes);
app.use('/api/carts', cartsRoutes);
app.use('/products', viewsRoutes);
app.use('/api/auth', authRoutes);
app.get('/', (req, res) => {
 res.send('¡API de Tienda funcionando!');
});
app.use(errorHandler); 
app.listen(port, () => {
 console.log(`🚀 Servidor escuchando en http://localhost:${port}`);
});