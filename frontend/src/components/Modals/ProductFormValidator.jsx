const validateProductData = (datas, productNameRef, skuNameRef, setProductNameError, setSkuError) => {
  const trimmedProductName = datas.product_name.trim();
  const trimmedSku = datas.product_sku.trim();

  if (!trimmedProductName || trimmedProductName === '') {
    productNameRef.current.focus();
    setProductNameError(true);
    return false;
  }
  if (!trimmedSku || trimmedSku === '') {
    skuNameRef.current.focus();
    setSkuError(true);
    return false
  }

  // Use spread operator to get all the unchanged values and trim product_name and sku
  datas = {
    ...datas,
    product_name: trimmedProductName,
    product_sku: trimmedSku
  }

  return datas = { datas };
}

export default validateProductData;