const express = require('express');
const { handleBfhl } = require('../controllers/hierarchyController');

const router = express.Router();

/**
 * POST /bfhl - Process hierarchy data
 */
router.post('/bfhl', handleBfhl);

module.exports = router;
