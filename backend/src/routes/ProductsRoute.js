import express from 'express';
import { db } from '../prisma/db.ts';

const products = [];

const router = express.Router();

router.get('/', async (req, res) => {
  const user = db.orm.public.User.all();

  await db.close();
  res.status(200).json(user);

});

router.post('/', async (req, res) => {
  products.push(req.body);

  res.status(200).json(products);
})


export default router;