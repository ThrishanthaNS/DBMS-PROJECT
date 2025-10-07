-- Paid Guest Database Management System
-- This script will run automatically when the MySQL container starts

-- Create guests table (main guest information)
CREATE TABLE IF NOT EXISTS guests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(20) NOT NULL,
    address TEXT,
    id_type ENUM('passport', 'driver_license', 'national_id', 'other') NOT NULL,
    id_number VARCHAR(50) NOT NULL,
    nationality VARCHAR(50),
    date_of_birth DATE,
    gender ENUM('male', 'female', 'other'),
    emergency_contact_name VARCHAR(100),
    emergency_contact_phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_phone (phone),
    INDEX idx_id_number (id_number)
);

-- Create room types table
CREATE TABLE IF NOT EXISTS room_types (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type_name VARCHAR(50) NOT NULL,
    description TEXT,
    base_price DECIMAL(10, 2) NOT NULL,
    max_occupancy INT NOT NULL DEFAULT 2,
    amenities TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create rooms table
CREATE TABLE IF NOT EXISTS rooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    room_number VARCHAR(10) NOT NULL UNIQUE,
    room_type_id INT NOT NULL,
    floor_number INT,
    status ENUM('available', 'occupied', 'maintenance', 'cleaning') DEFAULT 'available',
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (room_type_id) REFERENCES room_types(id),
    INDEX idx_room_number (room_number),
    INDEX idx_status (status)
);

-- Create bookings table (reservations and stays)
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    guest_id INT NOT NULL,
    room_id INT NOT NULL,
    check_in_date DATE NOT NULL,
    check_out_date DATE NOT NULL,
    actual_check_in DATETIME,
    actual_check_out DATETIME,
    number_of_guests INT NOT NULL DEFAULT 1,
    booking_status ENUM('confirmed', 'checked_in', 'checked_out', 'cancelled', 'no_show') DEFAULT 'confirmed',
    special_requests TEXT,
    total_amount DECIMAL(10, 2) NOT NULL,
    advance_payment DECIMAL(10, 2) DEFAULT 0.00,
    discount_amount DECIMAL(10, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (guest_id) REFERENCES guests(id) ON DELETE CASCADE,
    FOREIGN KEY (room_id) REFERENCES rooms(id),
    INDEX idx_check_in (check_in_date),
    INDEX idx_check_out (check_out_date),
    INDEX idx_status (booking_status)
);

-- Create payments table
CREATE TABLE IF NOT EXISTS payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    payment_method ENUM('cash', 'credit_card', 'debit_card', 'bank_transfer', 'upi', 'other') NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    payment_date DATETIME NOT NULL,
    payment_status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'completed',
    transaction_id VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    INDEX idx_payment_date (payment_date),
    INDEX idx_status (payment_status)
);

-- Create services table (additional services like laundry, food, etc.)
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    service_name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    category ENUM('food', 'laundry', 'transport', 'spa', 'other') DEFAULT 'other',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create booking_services table (services used by guests)
CREATE TABLE IF NOT EXISTS booking_services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    service_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    unit_price DECIMAL(10, 2) NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    service_date DATETIME NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id),
    INDEX idx_service_date (service_date)
);

-- Insert sample data for room types
INSERT INTO room_types (type_name, description, base_price, max_occupancy, amenities) VALUES 
('Single Room', 'Comfortable single occupancy room with basic amenities', 1500.00, 1, 'AC, WiFi, TV, Attached Bathroom'),
('Double Room', 'Spacious room for two guests with modern facilities', 2500.00, 2, 'AC, WiFi, TV, Attached Bathroom, Mini Fridge'),
('Deluxe Room', 'Premium room with additional comfort and luxury', 3500.00, 2, 'AC, WiFi, LED TV, Attached Bathroom, Mini Fridge, Room Service'),
('Suite', 'Luxury suite with separate living area', 5000.00, 4, 'AC, WiFi, LED TV, Attached Bathroom, Mini Fridge, Room Service, Balcony'),
('Dormitory', 'Shared accommodation for budget travelers', 800.00, 6, 'WiFi, Shared Bathroom, Lockers');

-- Insert sample rooms
INSERT INTO rooms (room_number, room_type_id, floor_number, status) VALUES 
('101', 1, 1, 'available'),
('102', 1, 1, 'occupied'),
('103', 2, 1, 'available'),
('104', 2, 1, 'available'),
('201', 2, 2, 'available'),
('202', 3, 2, 'occupied'),
('203', 3, 2, 'available'),
('204', 4, 2, 'available'),
('301', 4, 3, 'available'),
('D01', 5, 0, 'available');

-- Insert sample guests
INSERT INTO guests (full_name, email, phone, address, id_type, id_number, nationality, date_of_birth, gender, emergency_contact_name, emergency_contact_phone) VALUES 
('Rajesh Kumar', 'rajesh.kumar@email.com', '+91-9876543210', '123 MG Road, Bangalore, Karnataka', 'passport', 'P1234567', 'Indian', '1990-05-15', 'male', 'Priya Kumar', '+91-9876543211'),
('Sarah Johnson', 'sarah.johnson@email.com', '+1-555-0123', '456 Broadway, New York, USA', 'passport', 'US987654321', 'American', '1985-08-22', 'female', 'Mike Johnson', '+1-555-0124'),
('Ahmed Hassan', 'ahmed.hassan@email.com', '+971-50-1234567', 'Dubai Marina, Dubai, UAE', 'national_id', 'UAE123456789', 'Emirati', '1988-12-10', 'male', 'Fatima Hassan', '+971-50-1234568'),
('Chen Wei', 'chen.wei@email.com', '+86-138-0013-8000', 'Shanghai, China', 'passport', 'C9876543210', 'Chinese', '1992-03-18', 'female', 'Li Chen', '+86-138-0013-8001'),
('Maria Rodriguez', 'maria.rodriguez@email.com', '+34-612-345-678', 'Madrid, Spain', 'driver_license', 'ESP789012345', 'Spanish', '1987-11-25', 'female', 'Carlos Rodriguez', '+34-612-345-679');

-- Insert sample bookings
INSERT INTO bookings (guest_id, room_id, check_in_date, check_out_date, actual_check_in, number_of_guests, booking_status, total_amount, advance_payment) VALUES 
(1, 2, '2025-10-05', '2025-10-08', '2025-10-05 14:30:00', 1, 'checked_in', 4500.00, 1500.00),
(2, 6, '2025-10-04', '2025-10-10', '2025-10-04 16:00:00', 2, 'checked_in', 21000.00, 7000.00),
(3, 3, '2025-10-07', '2025-10-09', NULL, 2, 'confirmed', 5000.00, 2000.00),
(4, 7, '2025-10-06', '2025-10-08', NULL, 1, 'confirmed', 7000.00, 3500.00),
(5, 1, '2025-09-28', '2025-10-02', '2025-09-28 15:00:00', 1, 'checked_out', 6000.00, 2000.00);

-- Insert sample payments
INSERT INTO payments (booking_id, payment_method, amount, payment_date, payment_status, transaction_id) VALUES 
(1, 'cash', 1500.00, '2025-10-05 14:30:00', 'completed', 'CASH001'),
(2, 'credit_card', 7000.00, '2025-10-04 16:00:00', 'completed', 'CC789012345'),
(3, 'bank_transfer', 2000.00, '2025-10-06 10:00:00', 'completed', 'BT456789012'),
(4, 'upi', 3500.00, '2025-10-06 11:30:00', 'completed', 'UPI123456789'),
(5, 'cash', 6000.00, '2025-10-02 11:00:00', 'completed', 'CASH002');

-- Insert sample services
INSERT INTO services (service_name, description, price, category) VALUES 
('Breakfast', 'Continental breakfast served in room or dining hall', 300.00, 'food'),
('Lunch', 'Traditional Indian thali or continental lunch', 450.00, 'food'),
('Dinner', 'Multi-cuisine dinner with variety of options', 500.00, 'food'),
('Laundry Service', 'Washing and ironing of clothes (per kg)', 150.00, 'laundry'),
('Airport Pickup', 'Transportation from airport to guest house', 800.00, 'transport'),
('Airport Drop', 'Transportation from guest house to airport', 800.00, 'transport'),
('City Tour', 'Half-day guided city tour', 2000.00, 'other'),
('Extra Bedding', 'Additional mattress and bedding for extra guest', 200.00, 'other');

-- Insert sample booking services
INSERT INTO booking_services (booking_id, service_id, quantity, unit_price, total_price, service_date) VALUES 
(1, 1, 3, 300.00, 900.00, '2025-10-06 08:00:00'),
(1, 4, 2, 150.00, 300.00, '2025-10-06 10:00:00'),
(2, 1, 12, 300.00, 3600.00, '2025-10-05 08:00:00'),
(2, 2, 6, 450.00, 2700.00, '2025-10-05 13:00:00'),
(2, 5, 1, 800.00, 800.00, '2025-10-04 15:00:00'),
(5, 1, 5, 300.00, 1500.00, '2025-09-29 08:00:00'),
(5, 6, 1, 800.00, 800.00, '2025-10-02 10:00:00');

-- Create indexes for better performance
CREATE INDEX idx_guests_phone ON guests(phone);
CREATE INDEX idx_guests_email ON guests(email);
CREATE INDEX idx_bookings_dates ON bookings(check_in_date, check_out_date);
CREATE INDEX idx_bookings_status ON bookings(booking_status);
CREATE INDEX idx_payments_date ON payments(payment_date);
CREATE INDEX idx_rooms_status ON rooms(status);

-- Create useful views for the guest management system
CREATE OR REPLACE VIEW current_occupancy AS
SELECT 
    r.room_number,
    rt.type_name as room_type,
    g.full_name as guest_name,
    g.phone as guest_phone,
    b.check_in_date,
    b.check_out_date,
    b.number_of_guests,
    DATEDIFF(b.check_out_date, CURDATE()) as days_remaining
FROM bookings b
JOIN guests g ON b.guest_id = g.id
JOIN rooms r ON b.room_id = r.id
JOIN room_types rt ON r.room_type_id = rt.id
WHERE b.booking_status = 'checked_in'
ORDER BY r.room_number;

-- View for upcoming checkouts (next 3 days)
CREATE OR REPLACE VIEW upcoming_checkouts AS
SELECT 
    r.room_number,
    g.full_name as guest_name,
    g.phone as guest_phone,
    b.check_out_date,
    b.total_amount,
    COALESCE(SUM(p.amount), 0) as amount_paid,
    (b.total_amount - COALESCE(SUM(p.amount), 0)) as balance_due
FROM bookings b
JOIN guests g ON b.guest_id = g.id
JOIN rooms r ON b.room_id = r.id
LEFT JOIN payments p ON b.id = p.booking_id AND p.payment_status = 'completed'
WHERE b.booking_status = 'checked_in' 
    AND b.check_out_date BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL 3 DAY)
GROUP BY b.id, r.room_number, g.full_name, g.phone, b.check_out_date, b.total_amount
ORDER BY b.check_out_date;

-- View for upcoming checkins (next 3 days)
CREATE OR REPLACE VIEW upcoming_checkins AS
SELECT 
    r.room_number,
    g.full_name as guest_name,
    g.phone as guest_phone,
    g.email as guest_email,
    b.check_in_date,
    b.number_of_guests,
    b.total_amount,
    b.advance_payment,
    (b.total_amount - b.advance_payment) as balance_due
FROM bookings b
JOIN guests g ON b.guest_id = g.id
JOIN rooms r ON b.room_id = r.id
WHERE b.booking_status = 'confirmed' 
    AND b.check_in_date BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL 3 DAY)
ORDER BY b.check_in_date;

-- View for room availability
CREATE OR REPLACE VIEW room_availability AS
SELECT 
    r.room_number,
    rt.type_name,
    rt.base_price,
    rt.max_occupancy,
    r.status,
    CASE 
        WHEN r.status = 'occupied' THEN 'Occupied'
        WHEN r.status = 'maintenance' THEN 'Under Maintenance'
        WHEN r.status = 'cleaning' THEN 'Being Cleaned'
        ELSE 'Available'
    END as availability_status
FROM rooms r
JOIN room_types rt ON r.room_type_id = rt.id
ORDER BY r.room_number;

-- View for guest billing summary
CREATE OR REPLACE VIEW guest_billing_summary AS
SELECT 
    g.full_name as guest_name,
    g.phone,
    r.room_number,
    b.check_in_date,
    b.check_out_date,
    b.total_amount as room_charges,
    COALESCE(SUM(bs.total_price), 0) as service_charges,
    (b.total_amount + COALESCE(SUM(bs.total_price), 0)) as total_bill,
    COALESCE(SUM(p.amount), 0) as amount_paid,
    (b.total_amount + COALESCE(SUM(bs.total_price), 0) - COALESCE(SUM(p.amount), 0)) as balance_due,
    b.booking_status
FROM bookings b
JOIN guests g ON b.guest_id = g.id
JOIN rooms r ON b.room_id = r.id
LEFT JOIN booking_services bs ON b.id = bs.booking_id
LEFT JOIN payments p ON b.id = p.booking_id AND p.payment_status = 'completed'
WHERE b.booking_status IN ('checked_in', 'checked_out')
GROUP BY b.id, g.full_name, g.phone, r.room_number, b.check_in_date, b.check_out_date, b.total_amount, b.booking_status
ORDER BY b.check_in_date DESC;

-- Create stored procedures for common operations
DELIMITER //

-- Procedure to check in a guest
CREATE PROCEDURE CheckInGuest(IN bookingId INT)
BEGIN
    DECLARE room_id INT;
    
    -- Get room ID from booking
    SELECT room_id INTO room_id FROM bookings WHERE id = bookingId;
    
    -- Update booking status and actual check-in time
    UPDATE bookings 
    SET booking_status = 'checked_in', 
        actual_check_in = NOW() 
    WHERE id = bookingId;
    
    -- Update room status to occupied
    UPDATE rooms 
    SET status = 'occupied' 
    WHERE id = room_id;
    
    SELECT 'Guest checked in successfully' as message;
END //

-- Procedure to check out a guest
CREATE PROCEDURE CheckOutGuest(IN bookingId INT)
BEGIN
    DECLARE room_id INT;
    
    -- Get room ID from booking
    SELECT room_id INTO room_id FROM bookings WHERE id = bookingId;
    
    -- Update booking status and actual check-out time
    UPDATE bookings 
    SET booking_status = 'checked_out', 
        actual_check_out = NOW() 
    WHERE id = bookingId;
    
    -- Update room status to cleaning
    UPDATE rooms 
    SET status = 'cleaning' 
    WHERE id = room_id;
    
    SELECT 'Guest checked out successfully' as message;
END //

-- Function to calculate total bill for a booking
CREATE FUNCTION CalculateTotalBill(bookingId INT) 
RETURNS DECIMAL(10,2)
READS SQL DATA
DETERMINISTIC
BEGIN
    DECLARE room_charges DECIMAL(10,2) DEFAULT 0;
    DECLARE service_charges DECIMAL(10,2) DEFAULT 0;
    
    -- Get room charges
    SELECT total_amount INTO room_charges 
    FROM bookings 
    WHERE id = bookingId;
    
    -- Get service charges
    SELECT COALESCE(SUM(total_price), 0) INTO service_charges 
    FROM booking_services 
    WHERE booking_id = bookingId;
    
    RETURN room_charges + service_charges;
END //

DELIMITER ;