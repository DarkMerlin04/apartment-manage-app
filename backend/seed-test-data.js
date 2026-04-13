const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = './data.db';
const USER_ID = '07f24515-283b-4b12-a418-88cd526ce354';

const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Error opening database:', err);
    process.exit(1);
  }
  console.log('Connected to database');
});

const insertTestData = () => {
  db.serialize(() => {
    // Insert property
    db.run(
      `INSERT INTO properties (id, address, city, state, zip_code, bedrooms, bathrooms, monthly_rent)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      ['prop-001', '456 Oak Avenue', 'New York', 'NY', '10002', 3, 2, 2000],
      function(err) {
        if (err) {
          console.error('Error inserting property:', err.message);
        } else {
          console.log('✅ Property added');
        }
      }
    );

    // Insert lease
    db.run(
      `INSERT INTO leases (id, tenant_id, property_id, start_date, end_date, monthly_rent)
       VALUES (?, ?, ?, ?, ?, ?)`,
      ['lease-001', USER_ID, 'prop-001', '2024-01-01', '2025-12-31', 2000],
      function(err) {
        if (err) {
          console.error('Error inserting lease:', err.message);
        } else {
          console.log('✅ Lease added');
        }
      }
    );

    // Insert payment
    db.run(
      `INSERT INTO payments (id, lease_id, due_date, amount, status)
       VALUES (?, ?, ?, ?, ?)`,
      ['pay-001', 'lease-001', '2024-06-01', 2000, 'pending'],
      function(err) {
        if (err) {
          console.error('Error inserting payment:', err.message);
        } else {
          console.log('✅ Payment added');
        }
      }
    );

    // Insert maintenance request
    db.run(
      `INSERT INTO maintenance_requests (id, property_id, tenant_id, description, status)
       VALUES (?, ?, ?, ?, ?)`,
      ['maint-001', 'prop-001', USER_ID, 'Leaky kitchen faucet - needs fixing', 'submitted'],
      function(err) {
        if (err) {
          console.error('Error inserting maintenance request:', err.message);
        } else {
          console.log('✅ Maintenance request added');
        }

        // Close database
        db.close((err) => {
          if (err) console.error(err);
          console.log('\n✨ All test data added successfully!');
          console.log('Refresh your app to see the changes: http://localhost:3000\n');
          process.exit(0);
        });
      }
    );
  });
};

insertTestData();
