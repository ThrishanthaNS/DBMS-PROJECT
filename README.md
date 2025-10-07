# 🏨 Paid Guest Management System - Full Stack DBMS Project

A comprehensive **Guest House/Hotel Management System** built with React frontend, Node.js backend, and MySQL database, all containerized with Docker for seamless collaboration.

## ✨ **Project Features**

### 🎯 **Core Functionality**
- **Guest Registration & Management** - Complete guest profile management
- **Room Management** - Room types, availability, and status tracking
- **Booking System** - Reservations, check-ins, and check-outs
- **Payment Tracking** - Multiple payment methods and transaction history
- **Dashboard Analytics** - Real-time occupancy and revenue insights
- **Service Management** - Additional services (food, laundry, transport)

### 🔧 **Technical Features**
- **Modern UI/UX** - Professional, responsive design with gradients and animations
- **Real-time Data** - Live dashboard with current statistics
- **Database Views** - Pre-built views for occupancy, billing, and activities
- **Stored Procedures** - Automated check-in/check-out processes
- **RESTful API** - Clean, well-documented backend endpoints
- **Docker Containerization** - Zero-setup deployment for collaborators

## 🚀 **Quick Start**

### **Prerequisites**
- Docker Desktop installed and running
- Git (for collaboration)

### **🎬 One-Click Setup**
```powershell
# Navigate to project folder
cd "C:\Users\thris\DBMS\dbms-project"

# Start everything with one command
.\start.bat
```

### **🌐 Access Applications**
- **Frontend Dashboard**: http://localhost:3000
- **Backend API**: http://localhost:5000/api/health
- **Database Admin (phpMyAdmin)**: http://localhost:8080
- **MySQL Database**: localhost:3306

### **🔐 Database Credentials**
- **Database**: `dbms_app`
- **Username**: `dbms_user`
- **Password**: `dbms_password`
- **Admin Password**: `rootpassword`

## � **Database Schema**

### **Core Tables**
- **`guests`** - Guest personal information and contacts
- **`rooms`** - Room inventory with types and status
- **`room_types`** - Room categories with pricing and amenities
- **`bookings`** - Reservations and stay records
- **`payments`** - Payment transactions and methods
- **`services`** - Additional services offered
- **`booking_services`** - Services consumed by guests

### **Smart Views**
- **`current_occupancy`** - Live room occupancy status
- **`upcoming_checkins`** - Guests arriving in next 3 days
- **`upcoming_checkouts`** - Guests departing in next 3 days
- **`room_availability`** - Real-time room status
- **`guest_billing_summary`** - Complete billing information

### **Automated Procedures**
- **`CheckInGuest()`** - Automated guest check-in process
- **`CheckOutGuest()`** - Automated guest check-out process
- **`CalculateTotalBill()`** - Dynamic bill calculation

## 🎨 **User Interface Screenshots**

### **Dashboard Overview**
- Current guests count
- Available rooms
- Today's check-ins/check-outs
- Revenue tracking
- Quick actions

### **Guest Registration**
- Complete guest profile forms
- ID verification details
- Emergency contacts
- Address management

### **Room Management**
- Room status visualization
- Pricing and amenities
- Occupancy tracking
- Maintenance status

### **Real-time Activities**
- Upcoming arrivals
- Scheduled departures
- Payment tracking
- Service consumption

## 🛠️ **Development Guide**

### **Project Structure**
```
dbms-project/
├── 📄 docker-compose.yml        # Main orchestration
├── 📄 .env                      # Environment variables
├── 📄 start.bat / stop.bat      # Quick scripts
├── 📁 backend/                  # Node.js Express API
│   ├── 📄 server.js            # Main server file
│   ├── 📄 package.json         # Dependencies
│   └── 📄 Dockerfile           # Backend container
├── 📁 frontend/                 # React Application
│   ├── 📄 App.js               # Main React component
│   ├── 📄 index.css            # Modern styling
│   └── 📄 Dockerfile           # Frontend container
└── 📁 database/                # MySQL Setup
    └── 📁 init/
        └── 📄 01-init.sql      # Database schema & data
```

### **API Endpoints**

#### **Dashboard & Health**
- `GET /api/health` - System status
- `GET /api/dashboard` - Dashboard statistics

#### **Guest Management**
- `GET /api/guests` - List all guests
- `POST /api/guests` - Register new guest

#### **Room Management**
- `GET /api/rooms` - List all rooms with details
- `GET /api/room-types` - Available room types

#### **Booking Operations**
- `GET /api/bookings` - All bookings
- `POST /api/bookings` - Create new booking
- `POST /api/checkin/:id` - Check-in guest
- `POST /api/checkout/:id` - Check-out guest

#### **Activity Tracking**
- `GET /api/current-occupancy` - Current guests
- `GET /api/upcoming-checkins` - Arriving guests
- `GET /api/upcoming-checkouts` - Departing guests

#### **Payment Management**
- `GET /api/payments` - Payment history
- `POST /api/payments` - Record new payment

### **Development Commands**

```powershell
# Start development environment
docker-compose up -d

# View service logs
docker-compose logs -f [service-name]

# Rebuild after code changes
docker-compose up -d --build

# Stop all services
docker-compose down

# Reset database (removes all data)
docker-compose down -v
docker-compose up -d

# Access database directly
docker-compose exec mysql mysql -u dbms_user -p dbms_app
```

## 🤝 **Team Collaboration**

### **For New Team Members**

1. **Install Docker Desktop** on your machine
2. **Clone/download** the project folder
3. **Open terminal** in project directory
4. **Run** `.\start.bat` (Windows) or `docker-compose up -d`
5. **Access** http://localhost:3000 to start working!

### **No Setup Required**
- ✅ No Node.js installation needed
- ✅ No MySQL setup required
- ✅ No environment configuration
- ✅ Identical development environment for everyone
- ✅ Sample data included for immediate testing

### **Sharing Changes**
```bash
# Make your changes in respective folders
# Test locally
docker-compose up -d --build

# Commit and push to repository
git add .
git commit -m "Added new feature"
git push origin main

# Team members pull and rebuild
git pull origin main
docker-compose up -d --build
```

## 🎯 **Sample Data Included**

### **Pre-loaded Content**
- **5 Room Types** - Single, Double, Deluxe, Suite, Dormitory
- **10 Sample Rooms** - Various floors and statuses
- **5 Guest Profiles** - International guest examples
- **Multiple Bookings** - Past, current, and future reservations
- **Payment Records** - Different payment methods
- **Service Options** - Food, laundry, transport services

### **Ready-to-Demo Features**
- Guest check-ins and check-outs
- Room availability tracking
- Payment processing
- Service billing
- Dashboard analytics

## 🔧 **Customization Guide**

### **Adding New Features**

1. **Database Changes**
   - Edit `database/init/01-init.sql`
   - Add new tables, views, or procedures
   - Rebuild with `docker-compose down -v && docker-compose up -d`

2. **Backend API**
   - Add new routes in `backend/server.js`
   - Follow existing patterns for database queries
   - Test with `docker-compose logs -f backend`

3. **Frontend Components**
   - Add new React components in `frontend/src/App.js`
   - Use existing CSS classes for consistency
   - Hot reload available during development

### **Environment Customization**
Edit `.env` file:
```env
# Database Configuration
DB_HOST=mysql
DB_NAME=your_database_name
DB_USER=your_username
DB_PASSWORD=your_password

# Application Ports
FRONTEND_PORT=3000
BACKEND_PORT=5000
PHPMYADMIN_PORT=8080
MYSQL_PORT=3306
```

## � **Troubleshooting**

### **Common Issues**

**Services won't start:**
```powershell
# Check if ports are in use
netstat -an | findstr "3000 3306 5000 8080"

# Check Docker status
docker-compose ps

# View detailed logs
docker-compose logs
```

**Database connection issues:**
```powershell
# Restart MySQL service
docker-compose restart mysql

# Check MySQL health
docker-compose exec mysql mysqladmin -u dbms_user -p ping

# Reset everything
docker-compose down -v --remove-orphans
docker-compose up -d
```

**Frontend not loading:**
```powershell
# Check frontend logs
docker-compose logs -f frontend

# Rebuild frontend
docker-compose up -d --build frontend
```

## �️ **Security & Best Practices**

### **For Production Use**
- [ ] Change default database passwords
- [ ] Implement user authentication
- [ ] Add input validation and sanitization
- [ ] Set up HTTPS with SSL certificates
- [ ] Configure proper CORS policies
- [ ] Add rate limiting
- [ ] Implement data backup strategy

### **Development Guidelines**
- Use environment variables for sensitive data
- Follow RESTful API conventions
- Implement proper error handling
- Add data validation on both frontend and backend
- Use prepared statements for database queries
- Log important events and errors

## � **Learning Outcomes**

### **Database Skills**
- ✅ Complex relational database design
- ✅ Foreign key relationships and constraints
- ✅ Database views and stored procedures
- ✅ Query optimization and indexing
- ✅ Transaction management

### **Backend Development**
- ✅ RESTful API design
- ✅ Express.js framework
- ✅ Database integration with MySQL
- ✅ Error handling and validation
- ✅ Authentication concepts

### **Frontend Development**
- ✅ Modern React development
- ✅ State management
- ✅ API integration
- ✅ Responsive design
- ✅ Component-based architecture

### **DevOps & Deployment**
- ✅ Docker containerization
- ✅ Multi-service orchestration
- ✅ Environment configuration
- ✅ Development workflow

## � **Next Steps & Enhancements**

### **Phase 1 - Basic Enhancements**
- [ ] User authentication and authorization
- [ ] Advanced search and filtering
- [ ] Report generation (PDF/Excel)
- [ ] Email notifications
- [ ] Backup and restore functionality

### **Phase 2 - Advanced Features**
- [ ] Online booking portal
- [ ] Mobile responsive design
- [ ] Payment gateway integration
- [ ] SMS notifications
- [ ] Advanced analytics and charts

### **Phase 3 - Enterprise Features**
- [ ] Multi-property management
- [ ] Staff management and permissions
- [ ] Inventory management
- [ ] Housekeeping management
- [ ] Customer relationship management (CRM)

## 🏆 **Perfect for Academic Projects**

This project demonstrates:
- **Complete CRUD Operations**
- **Complex Database Relationships**
- **Modern Web Development Stack**
- **Professional UI/UX Design**
- **Real-world Business Logic**
- **Team Collaboration Workflow**
- **Documentation & Best Practices**

---

## 🎉 **Ready to Start?**

```powershell
# Quick start command
.\start.bat
```

**Then visit:** http://localhost:3000

**Happy Coding! 🚀**