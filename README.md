# 🚜 AgriRent - Agricultural Machinery Rental Platform

A full-stack web application for renting agricultural machinery with user authentication, machinery management, and rental tracking.

## 📋 Features

### Authentication & User Management
- User registration with email validation
- User login with JWT authentication
- Password hashing using bcrypt
- Persistent login with localStorage
- Secure logout functionality

### Machinery Management
- Create listings for agricultural machinery
- Add machinery with images (Multer file upload)
- Categorize machinery (Tractor, Harvester, Cultivator, Plough, etc.)
- Display machinery with details and owner information
- Show availability status

### Rental System
- Browse available machinery
- Filter machinery by category
- Calculate rental cost automatically (hourly basis)
- Book machinery with date/time selection
- Track active and completed rentals
- Automatic availability updates

### Dashboard
- View total available machinery count
- Filter machinery by category
- Browse machinery with images and details
- Quick rental booking

### Responsive Design
- Mobile-friendly UI
- Clean and intuitive interfaces
- Professional navbar with dynamic menu
- Accessible forms and buttons

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL
- **ORM:** Sequelize
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** bcryptjs
- **File Upload:** Multer
- **API:** RESTful APIs
- **Utilities:** CORS, dotenv

### Frontend
- **Library:** React (v18)
- **Routing:** React Router DOM (v6)
- **HTTP Client:** Axios
- **Styling:** CSS (custom)
- **Build Tool:** Create React App

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MySQL Server

### Step 1: Clone/Extract the Project

```bash
cd c:\Users\stsau\Desktop\p1
```

### Step 2: Setup MySQL Database

1. Open MySQL command line or MySQL Workbench
2. Execute the SQL schema:

```bash
# Using MySQL CLI
mysql -u root -p < database_schema.sql
```

Or copy the contents of `database_schema.sql` and execute in MySQL Workbench.

This will create:
- `agricultural_machinery` database
- `users` table
- `categories` table
- `machinery` table
- `rentals` table
- Sample categories

### Step 3: Setup Backend

```bash
cd backend

# Copy environment file
cp .env.example .env

# Edit .env with your database credentials
# Open .env and update:
# DB_HOST=localhost
# DB_USER=root (or your MySQL user)
# DB_PASSWORD=your_password
# DB_NAME=agricultural_machinery
# JWT_SECRET=your_secret_key
# PORT=5000

# Install dependencies
npm install

# Start the server
npm start
# or for development with auto-reload:
npm run dev
```

**Backend will start on:** `http://localhost:5000`

### Step 4: Setup Frontend

```bash
cd ../frontend

# Copy environment file
cp .env.example .env

# Install dependencies
npm install

# Start the React development server
npm start
```

**Frontend will open at:** `http://localhost:3000`

## 🚀 Running the Application

### Terminal 1 - Backend Server
```bash
cd backend
npm run dev
```

### Terminal 2 - Frontend Server
```bash
cd frontend
npm start
```

Both should start successfully. The React app will automatically open in your browser.

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Machinery
- `GET /api/machinery` - Get all available machinery
- `GET /api/machinery?categoryId=1` - Filter by category
- `GET /api/machinery/count` - Get total available count
- `GET /api/machinery/category/:categoryId` - Get machinery by category
- `GET /api/machinery/categories` - Get all categories
- `POST /api/machinery` - Add new machinery (protected) - requires image upload

### Rentals
- `POST /api/rentals` - Create rental (protected)
- `GET /api/rentals` - Get user's rentals (protected)
- `PUT /api/rentals/complete/:id` - Complete rental (protected)

### Health Check
- `GET /api/health` - Server health check

## 🔐 Authentication Flow

1. User registers with name, email, password
2. Password is hashed with bcrypt
3. On login, credentials are verified
4. JWT token is issued and stored in localStorage
5. Token is sent in Authorization header for protected routes
6. Token is validated using authMiddleware
7. On logout, token is deleted from localStorage

## 📁 Project Structure

```
p1/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── machineryController.js
│   │   └── rentalController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Category.js
│   │   ├── Machinery.js
│   │   └── Rental.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── machineryRoutes.js
│   │   └── rentalRoutes.js
│   ├── uploads/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── Navbar.css
│   │   ├── pages/
│   │   │   ├── Dashboard.js
│   │   │   ├── Register.js
│   │   │   ├── Login.js
│   │   │   ├── AddMachinery.js
│   │   │   ├── MachineryList.js
│   │   │   └── RentMachinery.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── Auth.css
│   │   │   ├── Dashboard.css
│   │   │   ├── AddMachinery.css
│   │   │   ├── MachineryList.css
│   │   │   └── RentMachinery.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── .env.example
│
└── database_schema.sql
```

## 🗄️ Database Schema

### Users Table
- id (PRIMARY KEY)
- name
- email (UNIQUE)
- password (hashed)
- created_at

### Categories Table
- id (PRIMARY KEY)
- name (UNIQUE)

Sample categories: Tractor, Harvester, Cultivator, Plough, Seeder, Sprayer, Thresher, Baler

### Machinery Table
- id (PRIMARY KEY)
- name
- description
- category_id (FOREIGN KEY)
- owner_id (FOREIGN KEY → Users)
- rent_per_hour
- image_path
- is_available (boolean)
- created_at

### Rentals Table
- id (PRIMARY KEY)
- machinery_id (FOREIGN KEY)
- renter_id (FOREIGN KEY → Users)
- start_time (datetime)
- end_time (datetime)
- total_hours
- total_cost
- status (Active / Completed)

## 🎨 Features Demo

### User Flow
1. **Register/Login** - Create account or login
2. **Dashboard** - View available machinery count and categories
3. **Browse Machinery** - Explore machinery by category
4. **Add Machinery** (if owner) - List own machinery
5. **Rent Machinery** - Select dates and book
6. **Manage Rentals** - View rental history
7. **Complete Rental** - Mark rental as done

### Navbar Behavior
- **Not Logged In:** Shows Dashboard, Login, Register
- **Logged In:** Shows Dashboard, Machinery List, Add Machinery, User Name, Logout
- **Active Links:** Highlighted in the navbar

## 🐛 Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Change PORT in .env to another port (e.g., 5001)
# Or kill the process using the port
```

**Database connection failed:**
- Verify MySQL is running
- Check credentials in .env
- Ensure database_name matches DB_NAME in .env
- Run `database_schema.sql` if tables don't exist

**Module not found:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Frontend Issues

**Port 3000 already in use:**
```bash
cd frontend
# React will ask to run on another port, agree to it
```

**Module not found:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

**CORS errors:**
- Ensure backend is running on correct port
- Check REACT_APP_API_BASE_URL in frontend/.env
- Verify CORS is enabled in backend/app.js

## 📝 Sample Test Data

### Register Test Users
- **Email:** farmer1@example.com, **Password:** password123
- **Email:** farmer2@example.com, **Password:** password123

### Sample Machinery Data
After login, add machinery:
- Name: Mahindra Tractor 475
- Category: Tractor
- Rent: ₹500/hour
- Description: Well-maintained tractor with good condition

## 🔒 Security Features

- Passwords hashed with bcrypt (10 rounds)
- JWT tokens with expiration (7 days)
- Protected API routes with authMiddleware
- File upload validation (image types, size limit 5MB)
- Environment variables for sensitive data
- CORS enabled for frontend-backend communication

## 📱 Responsive Breakpoints

- **Desktop:** 1200px+
- **Tablet:** 768px - 1199px
- **Mobile:** Below 768px
- **Small Mobile:** Below 480px

## 🚀 Future Enhancements

- Payment gateway integration
- Email notifications
- Reviews and ratings
- Advanced search filters
- Rental history export
- Admin dashboard
- Machine maintenance tracking
- User profile management
- Mobile app version

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Contributing

Feel free to fork, modify, and submit pull requests for any improvements.

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section
2. Verify all setup steps
3. Check browser console for frontend errors
4. Check terminal for backend errors
5. Ensure all dependencies are installed

---

**Happy Farming! 🌾**

Made with ❤️ for Agricultural Machinery Rental
#   A g r i - m a c h i n e - r e n t a l - p r o j e c t  
 