const { get, all } = require('../models/database');

const getLeases = async (req, res) => {
  try {
    const tenantId = req.user.id;

    const leases = await all(
      `SELECT l.*, p.address, p.city FROM leases l
       JOIN properties p ON l.property_id = p.id
       WHERE l.tenant_id = ?`,
      [tenantId]
    );

    res.json(leases);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch leases' });
  }
};

const getLeaseById = async (req, res) => {
  try {
    const tenantId = req.user.id;
    const { id } = req.params;

    const lease = await get(
      `SELECT l.*, p.address, p.city FROM leases l
       JOIN properties p ON l.property_id = p.id
       WHERE l.tenant_id = ? AND l.id = ?`,
      [tenantId, id]
    );

    if (!lease) {
      return res.status(404).json({ error: 'Lease not found' });
    }

    res.json(lease);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch lease' });
  }
};

module.exports = { getLeases, getLeaseById };
