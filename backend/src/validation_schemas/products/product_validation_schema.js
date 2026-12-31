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
    matches: {
      options: [/^[a-zA-Z0-9-]+$/]
    },
    errorMessage: 'Enter a valid SKU'
  },
  product_category: {
    optional: true,
    escape: true,
    isString: true,
    trim: true,
    notEmpty: true
  },
  product_notes: {
    optional: true,
    escape: true,
    isString: true,
    trim: true,
    notEmpty: true
  }
}


const getId = {
  id: {
    optional: true,
    isInt: true,
    trim: true,
    escape: true,
    errorMessage: 'Unable to get product'
  }
}

const searchProduct = {
  value: {
    optional: true,
    isString: true,
    escape: true,
    trim: true,
    errorMessage: 'Unable to search product'
  },
  page: {
    isInt: true,
    escape: true,
    optional: true,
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

const patchProduct = {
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
    matches: {
      options: [/^[a-zA-Z0-9-]+$/]
    },
    errorMessage: 'Enter a valid SKU'
  },
  product_category: {
    optional: true,
    escape: true,
    isString: true,
    trim: true
  },
  product_notes: {
    escape: true,
    optional: true,
    isString: true,
    trim: true
  }
}


export default { postProduct, getId, deleteProduct, patchProduct, searchProduct };