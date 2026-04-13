const { v4: uuidv4 } = require('uuid');
const { run, get, all } = require('../models/database');

const getProperties = async (req, res) => {
  try {
    const tenantId = req.user.id;

    const properties = await all(
      `SELECT p.* FROM properties p
       JOIN leases l ON p.id = l.property_id
       WHERE l.tenant_id = ?`,
      [tenantId]
    );

    res.json(properties);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch properties' });
  }
};

const getPropertyById = async (req, res) => {
  try {
    const tenantId = req.user.id;
    const { id } = req.params;

    const property = await get(
      `SELECT p.* FROM properties p
       JOIN leases l ON p.id = l.property_id
       WHERE l.tenant_id = ? AND p.id = ?`,
      [tenantId, id]
    );

    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }

    res.json(property);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch property' });
  }
};

module.exports = { getProperties, getPropertyById };
