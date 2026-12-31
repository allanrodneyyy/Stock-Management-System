
import { or } from '@prisma/orm-family-sql/orm-client';
import { db } from '../../prisma/db.ts';
import { matchedData } from 'express-validator';


const flattenCategoryArray = (arr) => {
  return arr.map((data) => data.product_category).join();
}

const flattenNotesArray = (arr) => {
  return arr.map((data) => data.product_notes).join();
}


const get_and_search = async (req, res) => {

  const { value, page } = matchedData(req);
  const NUMBER_OF_DATA = 10;
  const OFFSET = Math.ceil(NUMBER_OF_DATA * (page - 1));


  const data =
    await db.orm.public.Product
      .orderBy((product) => product.createdAt.asc())
      .select(
        "id",
        "product_name",
        "product_sku",
      )
      .include("category", (cat) => cat.select("product_category"))
      .include("notes", (note) => note.select("product_notes"))
      .where(
        (product) =>
          value
            ? or(product.product_name.ilike(`%${value}%`),
              product.product_sku.ilike(`%${value}%`))
            : undefined)
      .limit(NUMBER_OF_DATA)
      .offset(OFFSET)
      .all();


  const { numberOfItems } = await db.orm.public.Product.where(
    (product) =>
      value
        ? or(product.product_name.ilike(`%${value}%`),
          product.product_sku.ilike(`%${value}%`))
        : undefined)
    .aggregate((p) => ({
      numberOfItems: p.count(),
    }));

  const flattenData = data.map(({ id, product_name, product_sku, category, notes }) => {
    const product_category = flattenCategoryArray(category);
    const product_notes = flattenNotesArray(notes);

    return ({
      id,
      product_name,
      product_sku,
      product_category,
      product_notes,
    });
  });

  return res.status(200).json({ flattenData, numberOfItems });
}

const getId = async (req, res) => {
  const validated = matchedData(req);

  const { id, product_name, product_sku, category, notes } = await db.orm.public.Product
    .include("category", (cat) => cat.select("product_category"))
    .include("notes", (note) => note.select("product_notes"))
    .first({ id: validated.id })


  if (!id)
    return res.status(404).json({ message: 'Product not found' });

  const product_category = category.map((cat) => cat.product_category).join();
  const product_notes = notes.map((note) => note.product_notes).join();

  return res.status(200).json({
    id,
    product_name,
    product_sku,
    product_category,
    product_notes
  });

}

const post = async (req, res) => {
  const { product_name, product_sku, product_category, product_notes } = matchedData(req);

  const { product, category, notes } = await db.transaction(async (wr) => {
    const product = await wr.orm.public.Product.create({ product_name, product_sku });
    const category = await wr.orm.public.Category.create({ productId: product.id, product_category });
    const notes = await wr.orm.public.Notes.create({ productId: product.id, product_notes });
    const products_quantity = await wr.orm.public.Product_Quantity.create({ productId: product.id, quantity: 0, min_threshold: 0, reorder_quantity: 0 });
    return { product, category, notes };
  })


  res.status(201).json({
    id: product.id,
    product_name: product.product_name,
    product_sku: product.product_sku,
    product_category: category.product_category,
    product_notes: notes.product_notes
  }

  );

}

const patch = async (req, res) => {
  const product_id = req.params.id;
  const { product_name, product_sku, product_category, product_notes } = matchedData(req);
  let category, notes;

  const response = await db.transaction(async (wr) => {
    const product = await wr.orm.public.Product.where({ id: product_id }).update({ product_name, product_sku });
    if (product_category)
      category = await wr.orm.public.Category.where({ productId: product_id }).update({ product_category });
    if (product_notes)
      notes = await wr.orm.public.Notes.where({ productId: product_id }).update({ product_notes });


    return { product, category, notes };
  })

  if (response)
    res.sendStatus(204);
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


export default { get_and_search, post, patch, remove, getId }