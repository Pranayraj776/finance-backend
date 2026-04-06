const express = require('express');
const router = express.Router();

const { createUser, getUsers } = require('../controllers/userController');
const checkRole = require('../middleware/roleMiddleware');

// Only admin can create users
router.post('/', checkRole(['admin']), createUser);

// Admin & analyst can view users
router.get('/', checkRole(['admin', 'analyst']), getUsers);

module.exports = router;