
import { db } from '../../prisma/db.ts';
import { matchedData } from 'express-validator';


const get = async (req, res) => {
  const validated = matchedData(req);

  if (!validated.id) {
    const data =
      await db.orm.public.Product
        .orderBy((product) => product.createdAt.asc())
        .select(
          "id",
          "product_name",
          "product_sku",
          "product_category",
          "product_notes"
        )
        .all();

    return res.status(200).json(data);
  }

  const { id, product_name, product_sku, product_category, product_notes } = await db.orm.public.Product
    .first({ id: validated.id });

  if (!id)
    return res.status(404).json({ message: 'Product not found' });

  return res.status(200).json({
    id,
    product_name,
    product_sku,
    product_category,
    product_notes
  });

}

const post = async (req, res) => {
  const data = matchedData(req);
  const { id, product_name, product_sku, product_category, product_notes } =
    await db.orm.public.Product.create(data);

  res.status(201).json({
    id,
    product_name,
    product_sku,
    product_category,
    product_notes
  });
}

const patch = async (req, res) => {
  const product_id = req.params.id;
  const data = matchedData(req);

  const { id, product_name, product_sku, product_category, product_notes } =
    await db.orm.public.Product
      .where({ id: product_id })
      .update(data);

  res.status(200).json({
    id,
    product_name,
    product_sku,
    product_category,
    product_notes
  });
}

const remove = async (req, res) => {
  const { id } = matchedData(req);

  if (!id)
    return res.status(404).json({ msg: 'Id not found' });

  const deletedProduct = await db.orm.public.Product
    .where({ id })
    .delete();

  if (!deletedProduct)
    return res.status(404).json({ msg: 'No record deleted' });

  res.sendStatus(204);
}


export default { get, post, patch, remove }