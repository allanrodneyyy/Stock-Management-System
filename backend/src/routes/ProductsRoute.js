import express from 'express';
import { db } from '../prisma/db.ts';
import { checkSchema, matchedData, param, validationResult } from 'express-validator';
import schema from '../validation_schemas/products/product_validation_schema.js';
import productSchemaMiddleware from '../middleware/ProductMiddleware.js';

const router = express.Router();

router.use(productSchemaMiddleware);

router.get('/', async (req, res) => {
  const products = await db.orm.public.Product.all();
  res.status(200).json(products);
})


router.get('/:id', checkSchema(schema.searchProduct), async (req, res) => {
  const { id } = matchedData(req);
  const searchedProduct = await db.orm.public.Product
    .first({ id: id });

  if (!searchedProduct)
    return res.status(404).json({ message: 'Product not found' });

  res.status(200).json(searchedProduct);

});

router.post('/', checkSchema(schema.postProduct), async (req, res) => {
  const data = matchedData(req);
  const created = await db.orm.public.Product.create(data);
  res.status(200).json(created);
});

router.patch('/:id', param('id').isInt(), checkSchema(schema.checkProductId), async (req, res) => {

  const { id } = matchedData(req)
  const data = matchedData(req);


  // const created = await db.orm.public.Product
  //   .where({ id: data.id })
  //   .updateFirst()
  // res.status(200).json(created);

  res.status(200).json(id);
});



router.delete('/:id', checkSchema(schema.deleteProduct), async (req, res) => {
  const id = matchedData(req);

  const deletedProduct = await db.orm.public.Product
    .where(id)
    .delete();

  res.status(201).json(deletedProduct);
});


export default router;