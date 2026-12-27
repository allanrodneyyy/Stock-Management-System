import { validationResult } from 'express-validator';
import { db } from '../prisma/db.ts'
import { matchedData } from 'express-validator';
import { IdentifierRef } from '@prisma/orm-family-sql/relational-core/ast';

const productCheckInput = (req, res, next) => {
  const schemaResult = validationResult(req);

  if (!schemaResult.isEmpty())
    return res.status(404).json({ message: schemaResult.array() });

  next();
}

const checkProductIfExist = async (req, res, next) => {
  const product_id = req.params.id;
  const { product_name } = matchedData(req);

  const productExist = await db.orm.public.Product
    .first((product) => product.product_name.ilike(`${product_name}`));

  //For adding
  if (productExist && !product_id) return res.status(400).json({ msg: "Product already exist" });

  //For editing
  if (product_id)
    if (productExist && productExist.id !== Number(product_id))
      return res.status(400).json({ msg: "Product already exist" });

  next();
}

export default { productCheckInput, checkProductIfExist }