import React, { useState, useEffect } from 'react';
import { paymentService } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import './PaymentsPage.css';

const PaymentsPage = () => {
  const [payments, setPayments] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const response = await paymentService.getPayments();
        setPayments(response.data);
      } catch (err) {
        setError('Failed to load payments');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  const filteredPayments =
    filter === 'all' ? payments : payments.filter((p) => p.status === filter);

  const stats = {
    total: payments.reduce((sum, p) => sum + p.amount, 0),
    paid: payments
      .filter((p) => p.status === 'paid')
      .reduce((sum, p) => sum + p.amount, 0),
    pending: payments
      .filter((p) => p.status === 'pending')
      .reduce((sum, p) => sum + p.amount, 0),
    overdue: payments
      .filter((p) => p.status === 'overdue')
      .reduce((sum, p) => sum + p.amount, 0),
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="payments-page">
      <h1>Payment History</h1>

      {error && <div className="alert error">{error}</div>}

      <div className="payment-stats">
        <div className="stat-box">
          <span className="stat-label">Total Amount</span>
          <span className="stat-figure">${stats.total.toFixed(2)}</span>
        </div>
        <div className="stat-box paid">
          <span className="stat-label">Paid</span>
          <span className="stat-figure">${stats.paid.toFixed(2)}</span>
        </div>
        <div className="stat-box pending">
          <span className="stat-label">Pending</span>
          <span className="stat-figure">${stats.pending.toFixed(2)}</span>
        </div>
        <div className="stat-box overdue">
          <span className="stat-label">Overdue</span>
          <span className="stat-figure">${stats.overdue.toFixed(2)}</span>
        </div>
      </div>

      <div className="filter-section">
        <label htmlFor="filter">Filter by Status:</label>
        <select id="filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Payments</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>

      {filteredPayments.length === 0 ? (
        <div className="empty-state">
          <p>No payments found.</p>
        </div>
      ) : (
        <div className="payments-table card">
          <table>
            <thead>
              <tr>
                <th>Due Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Payment Date</th>
                <th>Days Since Due</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((payment) => {
                const today = new Date();
                const dueDate = new Date(payment.due_date);
                const daysSinceDue = Math.floor((today - dueDate) / (1000 * 60 * 60 * 24));

                return (
                  <tr key={payment.id}>
                    <td>{dueDate.toLocaleDateString()}</td>
                    <td>${payment.amount}</td>
                    <td>
                      <StatusBadge status={payment.status} />
                    </td>
                    <td>
                      {payment.payment_date
                        ? new Date(payment.payment_date).toLocaleDateString()
                        : '-'}
                    </td>
                    <td>{daysSinceDue > 0 ? daysSinceDue + ' days ago' : 'Upcoming'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PaymentsPage;
