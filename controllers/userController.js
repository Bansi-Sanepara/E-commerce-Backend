const { v4: uuid } = require('uuid');

let users = [];

exports.registerUser = (req, res) => {
  const user = { id: uuid(), ...req.body };
  users.push(user);
  res.status(201).json({ message: 'User registered', user });
};

exports.loginUser = (req, res) => {
  res.json({ message: 'Login successful (dummy)' });
};