const express = require('express');
const authMiddleware = require('../middleware/auth');
const {
  getMaintenanceRequests,
  getMaintenanceRequestById,
  createMaintenanceRequest
} = require('../controllers/maintenanceController');

const router = express.Router();

router.use(authMiddleware);
router.get('/', getMaintenanceRequests);
router.post('/', createMaintenanceRequest);
router.get('/:id', getMaintenanceRequestById);

module.exports = router;
