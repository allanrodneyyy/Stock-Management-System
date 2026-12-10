import express from 'express';
import { db } from '../src/prisma/db.ts'


const router = express.Router();

router.get('/', async (req, res) => {
  const user = db.orm.public.User.all();

  await db.close();
  res.status(200).json(user);

})


export default router;