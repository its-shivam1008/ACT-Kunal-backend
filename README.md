# Construction CMS Backend

Backend API for managing construction website content with MongoDB and Express.js.

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
Edit the `.env` file and add your MongoDB connection string:
```
MONGODB_URI=your_mongodb_connection_string_here
```

### 3. Seed the Database
```bash
# Create admin user (username: admin, password: secret123)
npm run seed:admin

# Seed home page data
npm run seed:homepage

# Or run both at once
npm run seed:all
```

### 4. Start the Server
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- **POST** `/api/auth/login` - Admin login
  ```json
  {
    "username": "admin",
    "password": "secret123"
  }
  ```
  Returns JWT token

- **GET** `/api/auth/verify` - Verify JWT token
  - Requires: `Authorization: Bearer <token>` header

### Home Page
- **GET** `/api/homepage` - Get home page data (public)
- **PUT** `/api/homepage` - Update home page data (protected)
  - Requires: `Authorization: Bearer <token>` header
- **POST** `/api/homepage` - Create home page data (protected)
  - Requires: `Authorization: Bearer <token>` header

### Health Check
- **GET** `/api/health` - Check server and database status

## Admin Credentials
- **Username:** admin
- **Password:** secret123

## Database Structure

### Collections
- `admins` - Admin users
- `homepages` - Home page content

### HomePage Schema
- `hero` - Hero section (title, subtitle, button, background image)
- `clientLogos` - Array of client logo images
- `stats` - Array of statistics (value, label)
- `features` - Features section with cards
- `companyInfo` - Company information section
- `cta` - Call-to-action section

## Project Structure
```
backend/
├── models/
│   ├── Admin.js          # Admin user model
│   └── HomePage.js       # Home page content model
├── routes/
│   ├── auth.js           # Authentication routes
│   └── homepage.js       # Home page CRUD routes
├── middleware/
│   └── auth.js           # JWT authentication middleware
├── scripts/
│   ├── seedAdmin.js      # Seed admin user
│   └── seedHomePage.js   # Seed home page data
├── .env                  # Environment variables
├── .env.example          # Environment template
├── server.js             # Express server
└── package.json          # Dependencies
```

## Notes
- JWT tokens expire after 24 hours
- Passwords are hashed using bcrypt
- CORS is enabled for all origins (configure for production)
- Database name: `kunalDb`
# ACT-Kundal-backend
