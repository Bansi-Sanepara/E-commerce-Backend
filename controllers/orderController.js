const { v4: uuid } = require('uuid');

let orders = [];

exports.placeOrder = (req, res) => {
  const order = {
    id: uuid(),
    items: req.body.items,
    total: req.body.total,
    date: new Date()
  };
  orders.push(order);
  res.status(201).json({ message: 'Order placed', order });
};

exports.getOrders = (req, res) => {
  res.json(orders);
};