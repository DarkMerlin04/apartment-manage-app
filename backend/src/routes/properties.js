const express = require('express');
const authMiddleware = require('../middleware/auth');
const { getProperties, getPropertyById } = require('../controllers/propertyController');

const router = express.Router();

router.use(authMiddleware);
router.get('/', getProperties);
router.get('/:id', getPropertyById);

module.exports = router;
