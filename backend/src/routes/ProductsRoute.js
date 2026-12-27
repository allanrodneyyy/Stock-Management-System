import express from 'express';
import { checkSchema } from 'express-validator';
import schema from '../validation_schemas/products/product_validation_schema.js';
import middleware from '../middleware/ProductMiddleware.js';
import products from '../controller/products/ProductsController.js';


const router = express.Router();

router.get('/', checkSchema(schema.searchProduct), middleware.productCheckInput, products.get_and_search);

router.get('/:id', checkSchema(schema.getId), middleware.productCheckInput, products.getId);

router.post('/', checkSchema(schema.postProduct), middleware.productCheckInput, middleware.checkProductIfExist, products.post)

router.patch('/:id', checkSchema(schema.patchProduct), middleware.productCheckInput, middleware.checkProductIfExist, products.patch);

router.delete('/:id', checkSchema(schema.deleteProduct), middleware.productCheckInput, products.remove);



export default router;