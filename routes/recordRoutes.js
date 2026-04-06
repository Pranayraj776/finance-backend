const express = require('express');
const router = express.Router();

const { createRecord, getRecords, getSummary } = require('../controllers/recordController');
const checkRole = require('../middleware/roleMiddleware');

// Create record → only admin
router.post('/', checkRole(['admin']), createRecord);

// Get records → admin + analyst
router.get('/', checkRole(['admin', 'analyst']), getRecords);

// Dashboard summary → admin + analyst
router.get('/summary', checkRole(['admin', 'analyst']), getSummary);

module.exports = router;