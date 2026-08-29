# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites
- Node.js installed
- MySQL running locally
- Two terminal windows

### Step 1: Database Setup (1 minute)
```bash
# Login to MySQL and run:
mysql -u root -p < database_schema.sql

# Enter your MySQL password and confirm database creation
```

### Step 2: Backend Setup (2 minutes)
```bash
cd backend

# Copy and edit .env file
cp .env.example .env

# Edit .env:
# - Set DB_USER (default: root)
# - Set DB_PASSWORD (your MySQL password)
# - Keep other defaults

# Install and start
npm install
npm start
```

**Backend Ready:** You'll see "✓ Database tables synchronized"

### Step 3: Frontend Setup (2 minutes)
```bash
cd ../frontend

npm install
npm start
```

**Frontend Ready:** Browser opens at http://localhost:3000

## 🧪 Test the Application

### 1. Register New User
- Click "Register"
- Fill in Name, Email, Password
- Submit

### 2. Login
- Click "Login"
- Enter your email and password
- Submit

### 3. Add Machinery (Optional)
- Click "Add Machinery"
- Fill in details
- Upload an image
- Submit

### 4. Browse Machinery
- Dashboard shows count
- Click categories to filter
- Click "Rent Now" to rent machinery

### 5. Complete Booking
- Select start and end time
- See calculated hours and cost
- Click "Confirm Booking"

## 🛑 Stop the Application

```bash
# Press Ctrl+C in both terminal windows
```

## 📚 Full Documentation

See [README.md](README.md) for complete documentation.

## ⚡ Common Commands

### Backend
```bash
npm start          # Run in production mode
npm run dev        # Run with auto-reload (nodemon)
npm install        # Install dependencies
```

### Frontend
```bash
npm start          # Start React dev server
npm build          # Build for production
npm install        # Install dependencies
```

## 🔧 Environment Variables

### Backend (.env)
```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=agricultural_machinery
DB_USER=root
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
UPLOAD_PATH=./uploads
```

### Frontend (.env)
```
REACT_APP_API_BASE_URL=http://localhost:5000
```

## ❌ Common Issues

| Issue | Solution |
|-------|----------|
| MySQL connection failed | Check credentials in .env, ensure MySQL is running |
| Port 5000 in use | Change PORT in backend/.env |
| Port 3000 in use | React will ask to use another port |
| Database not found | Run database_schema.sql again |
| Image upload fails | Check uploads folder exists, permissions set |
| Token not persisting | Check localStorage in browser developer tools |

## 📦 Installed Dependencies

### Backend
- express: Web framework
- sequelize: ORM
- mysql2: MySQL connector
- bcryptjs: Password hashing
- jsonwebtoken: JWT auth
- multer: File upload
- cors: Cross-origin requests
- dotenv: Environment variables

### Frontend
- react: UI library
- react-router-dom: Routing
- axios: HTTP client
- react-scripts: Build tools

---

**Need help?** Check the full [README.md](README.md) for detailed documentation.
