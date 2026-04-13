-- Sample Test Data for Apartment Management App
-- Run this after registering a user to populate your app with test data

-- Note: Replace 'TENANT_USER_ID' with actual user ID from registration

-- Insert test property
INSERT INTO properties (id, address, city, state, zip_code, bedrooms, bathrooms, monthly_rent, lease_start_date, lease_end_date)
VALUES
  ('prop-001', '123 Main Street', 'New York', 'NY', '10001', 2, 1, 1500, '2024-01-15', '2025-12-15'),
  ('prop-002', '456 Park Avenue', 'New York', 'NY', '10002', 3, 2, 2500, '2024-02-01', '2025-12-31');

-- Insert test leases (connect properties to tenants)
-- Replace TENANT_USER_ID with the actual user ID you registered
INSERT INTO leases (id, tenant_id, property_id, start_date, end_date, monthly_rent)
VALUES
  ('lease-001', 'TENANT_USER_ID', 'prop-001', '2024-01-15', '2025-12-15', 1500),
  ('lease-002', 'TENANT_USER_ID', 'prop-002', '2024-02-01', '2025-12-31', 2500);

-- Insert test payments (for May 2024)
INSERT INTO payments (id, lease_id, due_date, amount, status, payment_date)
VALUES
  ('pay-001', 'lease-001', '2024-05-01', 1500, 'paid', '2024-05-03'),
  ('pay-002', 'lease-001', '2024-06-01', 1500, 'pending', NULL),
  ('pay-003', 'lease-001', '2024-04-01', 1500, 'overdue', NULL),
  ('pay-004', 'lease-002', '2024-05-01', 2500, 'paid', '2024-05-02'),
  ('pay-005', 'lease-002', '2024-06-01', 2500, 'pending', NULL);

-- Insert test maintenance requests
INSERT INTO maintenance_requests (id, property_id, tenant_id, description, status)
VALUES
  ('maint-001', 'prop-001', 'TENANT_USER_ID', 'Leaky kitchen faucet - needs immediate attention', 'submitted'),
  ('maint-002', 'prop-001', 'TENANT_USER_ID', 'Air conditioning not working properly', 'in_progress'),
  ('maint-003', 'prop-002', 'TENANT_USER_ID', 'Bathroom toilet running continuously', 'completed');
