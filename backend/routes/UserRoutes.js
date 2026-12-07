import express from 'express';
import { db } from './../src/prisma/db.ts';

const router = express.Router();


router.get('/', async (_, res) => {
  const user = await db.orm.public.User.all();

  res.status(200).json({ user });
});


export default router;