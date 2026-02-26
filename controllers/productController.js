const products = require('../data/products');

exports.getAllProducts = (req, res) => {
  res.json(products);
};

exports.getProductById = (req, res, next) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) return next(new Error('Product not found'));
  res.json(product);
};