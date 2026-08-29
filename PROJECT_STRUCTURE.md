# Project Structure Overview

## 📁 Directory Layout

```
p1/  (Root Directory)
│
├── 📄 README.md                    # Main documentation
├── 📄 QUICK_START.md              # Quick setup guide
├── 📄 API_DOCUMENTATION.md        # API reference
├── 📄 database_schema.sql         # Database creation script
├── 📄 .gitignore                  # Git ignore file
│
├── 📦 backend/                    # Node.js + Express server
│   ├── config/
│   │   └── database.js            # Sequelize configuration
│   │
│   ├── controllers/               # Business logic
│   │   ├── authController.js      # Auth logic (register, login)
│   │   ├── machineryController.js # Machinery operations
│   │   └── rentalController.js    # Rental operations
│   │
│   ├── models/                    # Sequelize models
│   │   ├── User.js                # User model
│   │   ├── Category.js            # Category model
│   │   ├── Machinery.js           # Machinery model
│   │   └── Rental.js              # Rental model
│   │
│   ├── middleware/                # Express middleware
│   │   └── authMiddleware.js      # JWT verification
│   │
│   ├── routes/                    # API routes
│   │   ├── authRoutes.js          # /api/auth routes
│   │   ├── machineryRoutes.js     # /api/machinery routes
│   │   └── rentalRoutes.js        # /api/rentals routes
│   │
│   ├── uploads/                   # Machinery images storage
│   │
│   ├── app.js                     # Express app setup
│   ├── server.js                  # Server entry point
│   ├── package.json               # Backend dependencies
│   └── .env.example               # Environment template
│
└── 📦 frontend/                   # React application
    ├── public/
    │   └── index.html             # HTML template
    │
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js          # Navigation component
    │   │   └── Navbar.css         # Navbar styles
    │   │
    │   ├── pages/                 # Page components
    │   │   ├── Dashboard.js       # Home/Dashboard page
    │   │   ├── Register.js        # User registration
    │   │   ├── Login.js           # User login
    │   │   ├── AddMachinery.js    # Add new machinery
    │   │   ├── MachineryList.js   # Browse machinery
    │   │   └── RentMachinery.js   # Rental booking
    │   │
    │   ├── services/
    │   │   └── api.js             # Axios API calls
    │   │
    │   ├── styles/                # Page-specific CSS
    │   │   ├── Auth.css           # Login/Register styles
    │   │   ├── Dashboard.css      # Dashboard styles
    │   │   ├── AddMachinery.css   # Add machinery styles
    │   │   ├── MachineryList.css  # List view styles
    │   │   └── RentMachinery.css  # Rental form styles
    │   │
    │   ├── App.js                 # Main app component
    │   ├── App.css                # App styles
    │   ├── index.js               # React DOM render
    │   └── index.css              # Global styles
    │
    ├── package.json               # Frontend dependencies
    └── .env.example               # Environment template
```

## 🔄 Data Flow

### User Registration Flow
1. User fills form → Register.js
2. Form submission → api.js (authAPI.register)
3. POST /api/auth/register → Backend
4. authController.js processes → Database
5. Token returned → localStorage
6. Redirect to Dashboard

### Machinery Rental Flow
1. User views Dashboard → Displays available machinery
2. User clicks "Rent Now" → RentMachinery.js
3. User selects dates → Cost calculated automatically
4. Submit → POST /api/rentals → Backend
5. rentalController.js → Creates rental, updates availability
6. Success → Redirect to Dashboard

### Database Relations
- User → owns machinery (1-to-many)
- User → rents machinery (1-to-many)
- Category → contains machinery (1-to-many)
- Machinery → has rentals (1-to-many)

## 🔌 API Layer

### Backend Routes
```
/api/auth
  ├── POST /register
  └── POST /login

/api/machinery
  ├── GET / (list all)
  ├── GET /count
  ├── GET /category/:id
  ├── GET /categories
  └── POST / (add new) [Protected]

/api/rentals
  ├── GET / [Protected]
  ├── POST / (create) [Protected]
  └── PUT /complete/:id [Protected]
```

### Frontend Services
```
api.js
├── authAPI
│   ├── register()
│   └── login()
├── machineryAPI
│   ├── addMachinery()
│   ├── getAllMachinery()
│   ├── getMachineryByCategory()
│   ├── getMachineryCount()
│   └── getCategories()
└── rentalAPI
    ├── createRental()
    ├── getUserRentals()
    └── completeRental()
```

## 📦 Dependencies

### Backend Dependencies (package.json)
- express: Web framework
- sequelize: ORM
- mysql2: Database driver
- jsonwebtoken: JWT auth
- bcryptjs: Password hashing
- multer: File upload
- cors: Cross-origin requests
- dotenv: Environment variables

### Frontend Dependencies (package.json)
- react: UI framework
- react-router-dom: Client routing
- axios: HTTP client
- react-scripts: Build scripts

## 🔐 Security Layers

1. **Password hashing:** bcrypt (10 rounds)
2. **Authentication:** JWT tokens
3. **Protected routes:** authMiddleware checks token
4. **CORS:** Enabled for frontend-backend communication
5. **File validation:** Image types and size limits
6. **Environment secrets:** .env file (not in git)

## 🎨 Styling Architecture

- Global styles: App.css, index.css
- Component styles: Navbar.css
- Page styles: Auth.css, Dashboard.css, etc.
- Responsive design: Mobile, tablet, desktop breakpoints
- Color scheme: Green theme (#2c5f2d) for agriculture

## 🚀 Deployment Structure

The project is ready for deployment:
- Backend: Can be deployed to Heroku, AWS, DigitalOcean
- Frontend: Can be deployed to Netlify, Vercel, GitHub Pages
- Database: MySQL can be hosted on AWS RDS, DigitalOcean, etc.

## 📊 Database Schema

```
Users
├── id (PK)
├── name
├── email (UNIQUE)
├── password
└── created_at

Categories
├── id (PK)
└── name (UNIQUE)

Machinery
├── id (PK)
├── name
├── description
├── category_id (FK → Categories)
├── owner_id (FK → Users)
├── rent_per_hour
├── image_path
├── is_available
└── created_at

Rentals
├── id (PK)
├── machinery_id (FK → Machinery)
├── renter_id (FK → Users)
├── start_time
├── end_time
├── total_hours
├── total_cost
└── status
```

---

**For detailed documentation, refer to README.md and API_DOCUMENTATION.md**
