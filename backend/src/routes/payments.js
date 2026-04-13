const express = require('express');
const authMiddleware = require('../middleware/auth');
const { getPayments, getPaymentById } = require('../controllers/paymentController');

const router = express.Router();

router.use(authMiddleware);
router.get('/', getPayments);
router.get('/:id', getPaymentById);

module.exports = router;
