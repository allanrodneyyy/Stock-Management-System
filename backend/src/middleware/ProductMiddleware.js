import { validationResult } from 'express-validator';

const productSchemaMiddleware = (req, res, next) => {
  const schemaResult = validationResult(req);

  if (!schemaResult.isEmpty())
    return res.status(404).json({ message: schemaResult.array() });

  next();
}

export default productSchemaMiddleware