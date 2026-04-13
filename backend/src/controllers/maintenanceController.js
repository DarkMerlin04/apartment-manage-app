const { v4: uuidv4 } = require('uuid');
const { run, get, all } = require('../models/database');

const getMaintenanceRequests = async (req, res) => {
  try {
    const tenantId = req.user.id;

    const requests = await all(
      `SELECT mr.*, p.address FROM maintenance_requests mr
       JOIN properties p ON mr.property_id = p.id
       WHERE mr.tenant_id = ?
       ORDER BY mr.created_at DESC`,
      [tenantId]
    );

    res.json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch maintenance requests' });
  }
};

const getMaintenanceRequestById = async (req, res) => {
  try {
    const tenantId = req.user.id;
    const { id } = req.params;

    const request = await get(
      `SELECT mr.*, p.address FROM maintenance_requests mr
       JOIN properties p ON mr.property_id = p.id
       WHERE mr.tenant_id = ? AND mr.id = ?`,
      [tenantId, id]
    );

    if (!request) {
      return res.status(404).json({ error: 'Maintenance request not found' });
    }

    res.json(request);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch maintenance request' });
  }
};

const createMaintenanceRequest = async (req, res) => {
  try {
    const tenantId = req.user.id;
    const { propertyId, description } = req.body;

    if (!propertyId || !description) {
      return res.status(400).json({ error: 'Property ID and description required' });
    }

    const requestId = uuidv4();

    await run(
      `INSERT INTO maintenance_requests (id, property_id, tenant_id, description, status)
       VALUES (?, ?, ?, ?, ?)`,
      [requestId, propertyId, tenantId, description, 'submitted']
    );

    res.status(201).json({ id: requestId, status: 'submitted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create maintenance request' });
  }
};

module.exports = {
  getMaintenanceRequests,
  getMaintenanceRequestById,
  createMaintenanceRequest
};
