import express from 'express';
import { checkSchema } from 'express-validator';
import schema from '../validation_schemas/products/product_validation_schema.js';
import productSchemaMiddleware from '../middleware/ProductMiddleware.js';
import products from '../controller/products/ProductsController.js';

const router = express.Router();

router.get('/', checkSchema(schema.searchProduct), productSchemaMiddleware, products.get);

router.get('/:id', checkSchema(schema.searchProduct), productSchemaMiddleware, products.get);

router.post('/', checkSchema(schema.postProduct), productSchemaMiddleware, products.post)

router.patch('/:id', checkSchema(schema.patchProduct), productSchemaMiddleware, products.patch);

router.delete('/:id', checkSchema(schema.deleteProduct), productSchemaMiddleware, products.remove);



export default router;