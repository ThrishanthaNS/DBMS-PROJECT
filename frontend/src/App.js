import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Component for Dashboard
const Dashboard = ({ dashboardData }) => (
  <div className="card">
    <h2>📊 Dashboard Overview</h2>
    <div className="dashboard-stats">
      <div className="stat-card">
        <div className="stat-number">{dashboardData.current_guests || 0}</div>
        <div className="stat-label">Current Guests</div>
      </div>
      <div className="stat-card">
        <div className="stat-number">{dashboardData.available_rooms || 0}</div>
        <div className="stat-label">Available Rooms</div>
      </div>
      <div className="stat-card">
        <div className="stat-number">{dashboardData.todays_checkins || 0}</div>
        <div className="stat-label">Today's Check-ins</div>
      </div>
      <div className="stat-card">
        <div className="stat-number">{dashboardData.todays_checkouts || 0}</div>
        <div className="stat-label">Today's Check-outs</div>
      </div>
      <div className="stat-card">
        <div className="stat-number">₹{dashboardData.todays_revenue || 0}</div>
        <div className="stat-label">Today's Revenue</div>
      </div>
    </div>
  </div>
);

// Component for Guest Registration
const GuestRegistration = ({ onGuestAdded }) => {
  const [formData, setFormData] = useState({
    full_name: '', email: '', phone: '', address: '', id_type: 'passport',
    id_number: '', nationality: '', date_of_birth: '', gender: 'male',
    emergency_contact_name: '', emergency_contact_phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API_URL}/guests`, formData);
      setMessage('Guest registered successfully!');
      setFormData({
        full_name: '', email: '', phone: '', address: '', id_type: 'passport',
        id_number: '', nationality: '', date_of_birth: '', gender: 'male',
        emergency_contact_name: '', emergency_contact_phone: ''
      });
      if (onGuestAdded) onGuestAdded();
    } catch (error) {
      setMessage('Error registering guest');
    }
    setLoading(false);
  };

  return (
    <div className="card">
      <h2>👤 Guest Registration</h2>
      {message && (
        <div className={`alert ${message.includes('Error') ? 'alert-error' : 'alert-success'}`}>
          {message}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              className="input"
              value={formData.full_name}
              onChange={(e) => setFormData({...formData, full_name: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Phone *</label>
            <input
              type="tel"
              className="input"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              className="input"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Nationality</label>
            <input
              type="text"
              className="input"
              value={formData.nationality}
              onChange={(e) => setFormData({...formData, nationality: e.target.value})}
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>ID Type *</label>
            <select
              className="select"
              value={formData.id_type}
              onChange={(e) => setFormData({...formData, id_type: e.target.value})}
              required
            >
              <option value="passport">Passport</option>
              <option value="driver_license">Driver's License</option>
              <option value="national_id">National ID</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>ID Number *</label>
            <input
              type="text"
              className="input"
              value={formData.id_number}
              onChange={(e) => setFormData({...formData, id_number: e.target.value})}
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Date of Birth</label>
            <input
              type="date"
              className="input"
              value={formData.date_of_birth}
              onChange={(e) => setFormData({...formData, date_of_birth: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Gender</label>
            <select
              className="select"
              value={formData.gender}
              onChange={(e) => setFormData({...formData, gender: e.target.value})}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>Address</label>
          <textarea
            className="textarea"
            value={formData.address}
            onChange={(e) => setFormData({...formData, address: e.target.value})}
            placeholder="Complete address..."
          />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Emergency Contact Name</label>
            <input
              type="text"
              className="input"
              value={formData.emergency_contact_name}
              onChange={(e) => setFormData({...formData, emergency_contact_name: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Emergency Contact Phone</label>
            <input
              type="tel"
              className="input"
              value={formData.emergency_contact_phone}
              onChange={(e) => setFormData({...formData, emergency_contact_phone: e.target.value})}
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Registering...' : '✅ Register Guest'}
        </button>
      </form>
    </div>
  );
};

// Component for Rooms Management
const RoomsManagement = ({ rooms, roomTypes }) => (
  <div className="card">
    <h2>🏠 Rooms Management</h2>
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th>Room Number</th>
            <th>Type</th>
            <th>Price/Night</th>
            <th>Capacity</th>
            <th>Status</th>
            <th>Amenities</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map(room => (
            <tr key={room.id}>
              <td className="font-bold">{room.room_number}</td>
              <td>{room.type_name}</td>
              <td>₹{room.base_price}</td>
              <td>{room.max_occupancy} guests</td>
              <td>
                <span className={`status-badge status-${room.status}`}>
                  {room.status.replace('_', ' ')}
                </span>
              </td>
              <td className="text-small">{room.amenities}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// Component for Current Occupancy
const CurrentOccupancy = ({ occupancy, onCheckOut }) => (
  <div className="card">
    <h2>🏨 Current Occupancy</h2>
    {occupancy.length === 0 ? (
      <div className="empty-state">
        <h3>No guests currently checked in</h3>
        <p>All rooms are available for new bookings</p>
      </div>
    ) : (
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Room</th>
              <th>Guest Name</th>
              <th>Phone</th>
              <th>Check-in Date</th>
              <th>Check-out Date</th>
              <th>Guests</th>
              <th>Days Left</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {occupancy.map((guest, index) => (
              <tr key={index}>
                <td className="font-bold">{guest.room_number}</td>
                <td>{guest.guest_name}</td>
                <td>{guest.guest_phone}</td>
                <td>{new Date(guest.check_in_date).toLocaleDateString()}</td>
                <td>{new Date(guest.check_out_date).toLocaleDateString()}</td>
                <td>{guest.number_of_guests}</td>
                <td>
                  <span className={guest.days_remaining < 1 ? 'text-danger' : ''}>
                    {guest.days_remaining} days
                  </span>
                </td>
                <td>
                  <button 
                    className="btn btn-danger"
                    onClick={() => onCheckOut && onCheckOut(guest.booking_id)}
                  >
                    Check Out
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>
);

// Component for Upcoming Activities
const UpcomingActivities = ({ checkins, checkouts, onCheckIn }) => (
  <div>
    <div className="card">
      <h2>📅 Upcoming Check-ins (Next 3 Days)</h2>
      {checkins.length === 0 ? (
        <p className="text-muted">No upcoming check-ins</p>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Room</th>
                <th>Guest</th>
                <th>Phone</th>
                <th>Guests</th>
                <th>Balance Due</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {checkins.map((booking, index) => (
                <tr key={index}>
                  <td>{new Date(booking.check_in_date).toLocaleDateString()}</td>
                  <td className="font-bold">{booking.room_number}</td>
                  <td>{booking.guest_name}</td>
                  <td>{booking.guest_phone}</td>
                  <td>{booking.number_of_guests}</td>
                  <td>₹{booking.balance_due}</td>
                  <td>
                    <button 
                      className="btn btn-success"
                      onClick={() => onCheckIn && onCheckIn(booking.booking_id)}
                    >
                      Check In
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>

    <div className="card">
      <h2>📤 Upcoming Check-outs (Next 3 Days)</h2>
      {checkouts.length === 0 ? (
        <p className="text-muted">No upcoming check-outs</p>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Room</th>
                <th>Guest</th>
                <th>Phone</th>
                <th>Total Bill</th>
                <th>Paid</th>
                <th>Balance</th>
              </tr>
            </thead>
            <tbody>
              {checkouts.map((booking, index) => (
                <tr key={index}>
                  <td>{new Date(booking.check_out_date).toLocaleDateString()}</td>
                  <td className="font-bold">{booking.room_number}</td>
                  <td>{booking.guest_name}</td>
                  <td>{booking.guest_phone}</td>
                  <td>₹{booking.total_amount}</td>
                  <td>₹{booking.amount_paid}</td>
                  <td className={booking.balance_due > 0 ? 'text-danger font-bold' : 'text-success'}>
                    ₹{booking.balance_due}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  </div>
);

// Main App Component
function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [health, setHealth] = useState(null);
  const [dashboardData, setDashboardData] = useState({});
  const [rooms, setRooms] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [currentOccupancy, setCurrentOccupancy] = useState([]);
  const [upcomingCheckins, setUpcomingCheckins] = useState([]);
  const [upcomingCheckouts, setUpcomingCheckouts] = useState([]);

  useEffect(() => {
    checkHealth();
    fetchDashboardData();
    fetchRooms();
    fetchCurrentOccupancy();
    fetchUpcomingActivities();
  }, []);

  const checkHealth = async () => {
    try {
      const response = await axios.get(`${API_URL}/health`);
      setHealth(response.data);
    } catch (error) {
      setHealth({ error: 'Backend connection failed' });
    }
  };

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get(`${API_URL}/dashboard`);
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const fetchRooms = async () => {
    try {
      const [roomsRes, typesRes] = await Promise.all([
        axios.get(`${API_URL}/rooms`),
        axios.get(`${API_URL}/room-types`)
      ]);
      setRooms(roomsRes.data);
      setRoomTypes(typesRes.data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
  };

  const fetchCurrentOccupancy = async () => {
    try {
      const response = await axios.get(`${API_URL}/current-occupancy`);
      setCurrentOccupancy(response.data);
    } catch (error) {
      console.error('Error fetching occupancy:', error);
    }
  };

  const fetchUpcomingActivities = async () => {
    try {
      const [checkinsRes, checkoutsRes] = await Promise.all([
        axios.get(`${API_URL}/upcoming-checkins`),
        axios.get(`${API_URL}/upcoming-checkouts`)
      ]);
      setUpcomingCheckins(checkinsRes.data);
      setUpcomingCheckouts(checkoutsRes.data);
    } catch (error) {
      console.error('Error fetching upcoming activities:', error);
    }
  };

  const handleCheckIn = async (bookingId) => {
    try {
      await axios.post(`${API_URL}/checkin/${bookingId}`);
      fetchDashboardData();
      fetchCurrentOccupancy();
      fetchUpcomingActivities();
      fetchRooms();
    } catch (error) {
      console.error('Error checking in guest:', error);
    }
  };

  const handleCheckOut = async (bookingId) => {
    try {
      await axios.post(`${API_URL}/checkout/${bookingId}`);
      fetchDashboardData();
      fetchCurrentOccupancy();
      fetchUpcomingActivities();
      fetchRooms();
    } catch (error) {
      console.error('Error checking out guest:', error);
    }
  };

  const refreshData = () => {
    fetchDashboardData();
    fetchCurrentOccupancy();
    fetchUpcomingActivities();
  };

  const tabs = [
    { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'register', label: '👤 Register Guest', icon: '👤' },
    { id: 'rooms', label: '🏠 Rooms', icon: '🏠' },
    { id: 'occupancy', label: '🏨 Occupancy', icon: '🏨' },
    { id: 'activities', label: '📅 Activities', icon: '📅' }
  ];

  return (
    <div className="app">
      <div className="header">
        <h1>🏨 Paid Guest Management System</h1>
        <p>Complete Guest House & Hotel Management Solution</p>
        {health && (
          <div style={{ marginTop: '15px', fontSize: '0.9rem' }}>
            {health.error ? (
              <span>❌ {health.error}</span>
            ) : (
              <span>✅ System Online • Database Connected</span>
            )}
          </div>
        )}
      </div>

      <div className="nav-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'dashboard' && <Dashboard dashboardData={dashboardData} />}
      {activeTab === 'register' && <GuestRegistration onGuestAdded={refreshData} />}
      {activeTab === 'rooms' && <RoomsManagement rooms={rooms} roomTypes={roomTypes} />}
      {activeTab === 'occupancy' && <CurrentOccupancy occupancy={currentOccupancy} onCheckOut={handleCheckOut} />}
      {activeTab === 'activities' && (
        <UpcomingActivities 
          checkins={upcomingCheckins} 
          checkouts={upcomingCheckouts}
          onCheckIn={handleCheckIn}
        />
      )}

      <div className="card text-center">
        <h3>🔧 Quick Actions</h3>
        <button className="btn btn-secondary" onClick={checkHealth}>
          🔍 Check System Health
        </button>
        <button className="btn btn-secondary" onClick={refreshData}>
          🔄 Refresh Data
        </button>
        <a href="http://localhost:8080" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          🗄️ Database Admin
        </a>
      </div>
    </div>
  );
}

export default App;