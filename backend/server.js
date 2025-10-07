const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Test database connection
db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to Guest Management Database');
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Paid Guest Management System API is running!', 
    database: 'Connected',
    timestamp: new Date().toISOString()
  });
});

// Dashboard summary route
app.get('/api/dashboard', (req, res) => {
  const dashboardQuery = `
    SELECT 
      (SELECT COUNT(*) FROM bookings WHERE booking_status = 'checked_in') as current_guests,
      (SELECT COUNT(*) FROM rooms WHERE status = 'available') as available_rooms,
      (SELECT COUNT(*) FROM bookings WHERE check_in_date = CURDATE()) as todays_checkins,
      (SELECT COUNT(*) FROM bookings WHERE check_out_date = CURDATE()) as todays_checkouts,
      (SELECT SUM(amount) FROM payments WHERE DATE(payment_date) = CURDATE()) as todays_revenue
  `;
  
  db.query(dashboardQuery, (err, results) => {
    if (err) {
      console.error('Error fetching dashboard data:', err);
      res.status(500).json({ error: 'Internal server error' });
      return;
    }
    res.json(results[0]);
  });
});

// Guests routes
app.get('/api/guests', (req, res) => {
  const query = 'SELECT * FROM guests ORDER BY created_at DESC';
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching guests:', err);
      res.status(500).json({ error: 'Internal server error' });
      return;
    }
    res.json(results);
  });
});

app.post('/api/guests', (req, res) => {
  const { full_name, email, phone, address, id_type, id_number, nationality, date_of_birth, gender, emergency_contact_name, emergency_contact_phone } = req.body;
  
  if (!full_name || !phone || !id_type || !id_number) {
    return res.status(400).json({ error: 'Name, phone, ID type, and ID number are required' });
  }
  
  const query = `
    INSERT INTO guests (full_name, email, phone, address, id_type, id_number, nationality, date_of_birth, gender, emergency_contact_name, emergency_contact_phone) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  
  db.query(query, [full_name, email, phone, address, id_type, id_number, nationality, date_of_birth, gender, emergency_contact_name, emergency_contact_phone], (err, results) => {
    if (err) {
      console.error('Error creating guest:', err);
      res.status(500).json({ error: 'Internal server error' });
      return;
    }
    res.status(201).json({ 
      message: 'Guest registered successfully', 
      guestId: results.insertId 
    });
  });
});

// Rooms routes
app.get('/api/rooms', (req, res) => {
  const query = `
    SELECT r.*, rt.type_name, rt.base_price, rt.max_occupancy, rt.amenities
    FROM rooms r
    JOIN room_types rt ON r.room_type_id = rt.id
    ORDER BY r.room_number
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching rooms:', err);
      res.status(500).json({ error: 'Internal server error' });
      return;
    }
    res.json(results);
  });
});

app.get('/api/room-types', (req, res) => {
  const query = 'SELECT * FROM room_types ORDER BY base_price';
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching room types:', err);
      res.status(500).json({ error: 'Internal server error' });
      return;
    }
    res.json(results);
  });
});

// Bookings routes
app.get('/api/bookings', (req, res) => {
  const query = `
    SELECT b.*, g.full_name as guest_name, g.phone as guest_phone, 
           r.room_number, rt.type_name as room_type
    FROM bookings b
    JOIN guests g ON b.guest_id = g.id
    JOIN rooms r ON b.room_id = r.id
    JOIN room_types rt ON r.room_type_id = rt.id
    ORDER BY b.created_at DESC
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching bookings:', err);
      res.status(500).json({ error: 'Internal server error' });
      return;
    }
    res.json(results);
  });
});

app.post('/api/bookings', (req, res) => {
  const { guest_id, room_id, check_in_date, check_out_date, number_of_guests, total_amount, advance_payment, special_requests } = req.body;
  
  if (!guest_id || !room_id || !check_in_date || !check_out_date || !total_amount) {
    return res.status(400).json({ error: 'Required fields missing' });
  }
  
  const query = `
    INSERT INTO bookings (guest_id, room_id, check_in_date, check_out_date, number_of_guests, total_amount, advance_payment, special_requests) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;
  
  db.query(query, [guest_id, room_id, check_in_date, check_out_date, number_of_guests, total_amount, advance_payment || 0, special_requests], (err, results) => {
    if (err) {
      console.error('Error creating booking:', err);
      res.status(500).json({ error: 'Internal server error' });
      return;
    }
    res.status(201).json({ 
      message: 'Booking created successfully', 
      bookingId: results.insertId 
    });
  });
});

// Current occupancy
app.get('/api/current-occupancy', (req, res) => {
  const query = 'SELECT * FROM current_occupancy';
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching current occupancy:', err);
      res.status(500).json({ error: 'Internal server error' });
      return;
    }
    res.json(results);
  });
});

// Upcoming checkouts
app.get('/api/upcoming-checkouts', (req, res) => {
  const query = 'SELECT * FROM upcoming_checkouts';
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching upcoming checkouts:', err);
      res.status(500).json({ error: 'Internal server error' });
      return;
    }
    res.json(results);
  });
});

// Upcoming checkins
app.get('/api/upcoming-checkins', (req, res) => {
  const query = 'SELECT * FROM upcoming_checkins';
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching upcoming checkins:', err);
      res.status(500).json({ error: 'Internal server error' });
      return;
    }
    res.json(results);
  });
});

// Check-in guest
app.post('/api/checkin/:bookingId', (req, res) => {
  const bookingId = req.params.bookingId;
  
  const query = 'CALL CheckInGuest(?)';
  
  db.query(query, [bookingId], (err, results) => {
    if (err) {
      console.error('Error checking in guest:', err);
      res.status(500).json({ error: 'Internal server error' });
      return;
    }
    res.json({ message: 'Guest checked in successfully' });
  });
});

// Check-out guest
app.post('/api/checkout/:bookingId', (req, res) => {
  const bookingId = req.params.bookingId;
  
  const query = 'CALL CheckOutGuest(?)';
  
  db.query(query, [bookingId], (err, results) => {
    if (err) {
      console.error('Error checking out guest:', err);
      res.status(500).json({ error: 'Internal server error' });
      return;
    }
    res.json({ message: 'Guest checked out successfully' });
  });
});

// Payments routes
app.get('/api/payments', (req, res) => {
  const query = `
    SELECT p.*, b.id as booking_id, g.full_name as guest_name, r.room_number
    FROM payments p
    JOIN bookings b ON p.booking_id = b.id
    JOIN guests g ON b.guest_id = g.id
    JOIN rooms r ON b.room_id = r.id
    ORDER BY p.payment_date DESC
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching payments:', err);
      res.status(500).json({ error: 'Internal server error' });
      return;
    }
    res.json(results);
  });
});

app.post('/api/payments', (req, res) => {
  const { booking_id, payment_method, amount, transaction_id, notes } = req.body;
  
  if (!booking_id || !payment_method || !amount) {
    return res.status(400).json({ error: 'Booking ID, payment method, and amount are required' });
  }
  
  const query = `
    INSERT INTO payments (booking_id, payment_method, amount, payment_date, transaction_id, notes) 
    VALUES (?, ?, ?, NOW(), ?, ?)
  `;
  
  db.query(query, [booking_id, payment_method, amount, transaction_id, notes], (err, results) => {
    if (err) {
      console.error('Error recording payment:', err);
      res.status(500).json({ error: 'Internal server error' });
      return;
    }
    res.status(201).json({ 
      message: 'Payment recorded successfully', 
      paymentId: results.insertId 
    });
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Paid Guest Management API Server running on port ${PORT}`);
});