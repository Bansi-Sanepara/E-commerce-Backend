let cart = [];

exports.getCart = (req, res) => {
  res.json(cart);
};

exports.addToCart = (req, res) => {
  cart.push(req.body);
  res.status(201).json({ message: 'Item added', cart });
};

exports.removeFromCart = (req, res) => {
  cart = cart.filter(item => item.id != req.params.id);
  res.json({ message: 'Item removed', cart });
};