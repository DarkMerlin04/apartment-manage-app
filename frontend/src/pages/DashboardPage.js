import React, { useState, useEffect } from 'react';
import { propertyService, paymentService, leaseService } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import './DashboardPage.css';

const DashboardPage = () => {
  const [stats, setStats] = useState({
    properties: 0,
    pendingPayments: 0,
    nextDueDate: null,
  });
  const [recentPayments, setRecentPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [properties, payments] = await Promise.all([
          propertyService.getProperties(),
          paymentService.getPayments(),
        ]);

        const pendingPayments = payments.data.filter((p) => p.status === 'pending').length;
        const nextDue = payments.data
          .filter((p) => p.status === 'pending')
          .sort((a, b) => new Date(a.due_date) - new Date(b.due_date))[0]?.due_date;

        setStats({
          properties: properties.data.length,
          pendingPayments,
          nextDueDate: nextDue,
        });

        setRecentPayments(payments.data.slice(0, 5));
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>

      {error && <div className="alert error">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🏠</div>
          <div className="stat-content">
            <h3>Properties</h3>
            <p className="stat-value">{stats.properties}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Pending Payments</h3>
            <p className="stat-value">{stats.pendingPayments}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-content">
            <h3>Next Due Date</h3>
            <p className="stat-value">
              {stats.nextDueDate ? new Date(stats.nextDueDate).toLocaleDateString() : 'N/A'}
            </p>
          </div>
        </div>
      </div>

      <div className="recent-payments">
        <h2>Recent Payments</h2>
        <table>
          <thead>
            <tr>
              <th>Due Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Payment Date</th>
            </tr>
          </thead>
          <tbody>
            {recentPayments.map((payment) => (
              <tr key={payment.id}>
                <td>{new Date(payment.due_date).toLocaleDateString()}</td>
                <td>${payment.amount}</td>
                <td>
                  <StatusBadge status={payment.status} />
                </td>
                <td>{payment.payment_date ? new Date(payment.payment_date).toLocaleDateString() : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DashboardPage;
