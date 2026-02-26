const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const {
  registerUser,
  loginUser
} = require('../controllers/userController');

const router = express.Router();

router.post(
  '/register',
  [
    body('email').isEmail(),
    body('password').isLength({ min: 6 })
  ],
  validate,
  registerUser
);

router.post('/login', loginUser);

module.exports = router;