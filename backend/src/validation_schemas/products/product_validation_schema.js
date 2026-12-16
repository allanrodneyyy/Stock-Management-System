const postTransaction = {
  product_name: {
    isString: true,
    notEmpty: true,
    trim: true,
    escape: true,
    errorMessage: 'Enter a valid product name'

  },
  product_sku: {
    notEmpty: true,
    isString: true,
    trim: true,
    escape: true,
    errorMessage: 'Enter a valid SKU'
  },
  product_category: {
    escape: true,
    isString: true,
    trim: true
  },
  product_notes: {
    escape: true,
    isString: true,
    trim: true
  }
}


export default postTransaction;