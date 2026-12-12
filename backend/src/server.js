import express from 'express';
import ProductsRoute from '../src/routes/ProductsRoute.js';

const app = express();
const PORT = process.env.PORT || 8080;


app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/api/products', ProductsRoute);

app.listen(PORT, () => {
  console.log(`Server is running ${PORT}`)
})