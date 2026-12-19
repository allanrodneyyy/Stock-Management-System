const postProduct = {
  product_name: {
    isString: true,
    notEmpty: true,
    trim: true,
    escape: true,
    errorMessage: 'Enter a valid product name'
  },
  product_sku: {
    notEmpty: true,
    trim: true,
    escape: true,
    // matches: {
    //   options: {
    //     pattern: (/^[a-zA-Z0-9-]+$/)
    //   }
    // },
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

const deleteProduct = {
  id: {
    isInt: true,
    notEmpty: true,
    trim: true,
    escape: true,
    errorMessage: 'Enter a valid id'
  }
}


export default { postProduct, deleteProduct };