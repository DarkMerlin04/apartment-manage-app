const { get, all } = require('../models/database');

const getPayments = async (req, res) => {
  try {
    const tenantId = req.user.id;

    const payments = await all(
      `SELECT p.*, l.id as lease_id FROM payments p
       JOIN leases l ON p.lease_id = l.id
       WHERE l.tenant_id = ?
       ORDER BY p.due_date DESC`,
      [tenantId]
    );

    res.json(payments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch payments' });
  }
};

const getPaymentById = async (req, res) => {
  try {
    const tenantId = req.user.id;
    const { id } = req.params;

    const payment = await get(
      `SELECT p.* FROM payments p
       JOIN leases l ON p.lease_id = l.id
       WHERE l.tenant_id = ? AND p.id = ?`,
      [tenantId, id]
    );

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    res.json(payment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch payment' });
  }
};

module.exports = { getPayments, getPaymentById };
