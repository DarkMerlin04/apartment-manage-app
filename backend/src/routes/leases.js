const express = require('express');
const authMiddleware = require('../middleware/auth');
const { getLeases, getLeaseById } = require('../controllers/leaseController');

const router = express.Router();

router.use(authMiddleware);
router.get('/', getLeases);
router.get('/:id', getLeaseById);

module.exports = router;
