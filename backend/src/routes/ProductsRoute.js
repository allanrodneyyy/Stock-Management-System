import express from 'express';
import { db } from '../prisma/db.ts';
import { body, checkSchema, matchedData, validationResult } from 'express-validator';
import postTransaction from '../validation_schemas/products/product_validation_schema.js';

const products = [];

const router = express.Router();

router.get('/', async (req, res) => {
  const user = db.orm.public.User.all();

  await db.close();
  res.status(200).json(user);

});

router.post('/', checkSchema(postTransaction), async (req, res) => {
  console.log(req.body);
  const schemaResult = validationResult(req);
  if (!schemaResult.isEmpty())
    return res.status(404).json({ message: schemaResult.array() });

  const data = matchedData(req);

  const created = await db.orm.public.Product.create(data);


  res.status(200).json(created);
})


export default router;