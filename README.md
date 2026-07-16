# MegaMart Backend API

A comprehensive Express.js backend for the MegaMart e-commerce platform with authentication, product management, vendor management, and payment integration.

## 🚀 Features

- **Authentication**: JWT-based authentication with NextAuth support
- **User Management**: Admin, Vendor, and Customer roles
- **Product Management**: Full CRUD operations for products with categories, brands, and tags
- **Shop/Vendor Management**: Multi-vendor support
- **Order Management**: Complete order lifecycle management
- **Payment Integration**: SSL Commerce payment gateway integration
- **File Uploads**: Cloudinary integration for image management
- **Email Notifications**: SMTP-based email system
- **CORS Support**: Configured for both local development and production domains
- **Passport.js**: Social authentication (Google OAuth 2.0)

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account (for image uploads)
- Google OAuth credentials
- SMTP email credentials

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy `.env.example` to `.env` for development:

```bash
cp .env.example .env
```

For production deployment, set environment variables directly on your hosting platform (Vercel, etc.).

### 4. Configure environment variables

Edit `.env` and add your configuration:

```env
# Application
NODE_ENV=development
PORT=5000

# Database
DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/mega-mart

# JWT
JWT_ACCESS_SECRET=your_access_secret_key
JWT_REFRESH_SECRET=your_refresh_secret_key
JWT_ACCESS_EXPIRES=7d
JWT_REFRESH_EXPIRES=30d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Google OAuth
GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# Frontend URLs
FRONTEND_URL=http://localhost:3000
FRONTEND_URL_ADMIN=http://localhost:3001

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SMTP_FROM=noreply@megamart.com

# SSL Commerce
SSL_STORE_ID=your_store_id
SSL_STORE_PASS=your_store_password
```

## 🚀 Getting Started

### Development Mode

Start the development server with hot-reload:

```bash
npm run dev
```

The API will be available at `http://localhost:5000`

### Production Build

Build for production:

```bash
npm run build
```

Start the production server:

```bash
npm run start:prod
```

## 📁 Project Structure

```
src/app/
├── config/           # Configuration files (database, passport, etc.)
├── middlewares/      # Express middlewares
├── modules/          # Feature modules
│   ├── auth/        # Authentication
│   ├── user/        # User management
│   ├── product/     # Product management
│   ├── order/       # Order management
│   ├── vendor/      # Vendor management
│   ├── payment/     # Payment processing
│   └── ...
├── routes/          # Route definitions
├── utils/           # Helper utilities
├── errors/          # Error handling
├── app.ts           # Express app setup
└── server.ts        # Server startup
```

## 🔗 API Endpoints

### Authentication

- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout/:id` - User logout
- `GET /api/v1/auth/me` - Get current user
- `GET /api/v1/auth/google` - Google OAuth login
- `GET /api/v1/auth/google/callback` - Google OAuth callback

### Products

- `GET /api/v1/products` - Get all products
- `POST /api/v1/products` - Create product (vendor/admin)
- `GET /api/v1/products/:id` - Get product details
- `PUT /api/v1/products/:id` - Update product
- `DELETE /api/v1/products/:id` - Delete product

### Categories

- `GET /api/v1/categories` - Get all categories
- `POST /api/v1/categories` - Create category (admin)
- `PUT /api/v1/categories/:id` - Update category
- `DELETE /api/v1/categories/:id` - Delete category

### Orders

- `GET /api/v1/orders` - Get orders
- `POST /api/v1/orders` - Create order
- `GET /api/v1/orders/:id` - Get order details
- `PUT /api/v1/orders/:id` - Update order status

### Vendors/Shops

- `GET /api/v1/shops` - Get all shops
- `POST /api/v1/shops` - Create shop (vendor)
- `GET /api/v1/shops/:id` - Get shop details
- `PUT /api/v1/shops/:id` - Update shop

## 🔐 CORS Configuration

The backend is configured to accept requests from:

**Development:**
- `http://localhost:3000` (Customer frontend)
- `http://localhost:3001` (Admin dashboard)
- `http://localhost:5173` (Vite dev server)

**Production:**
- `https://mega-mart.store` (Customer site)
- `https://www.mega-mart.store` (WWW version)
- `https://admin.mega-mart.store` (Admin dashboard)
- `https://apps.mega-mart.store` (Apps subdomain)

CORS is configured with `credentials: true` to support cookies and authentication headers.

## 🔄 Environment Loading

The backend automatically loads the appropriate environment file based on `NODE_ENV`:

- **Development** (`NODE_ENV=development`): Loads `.env`
- **Production** (`NODE_ENV=production`): Loads `.env.production`

**Important**: Environment files containing secrets (`.env`, `.env.production`) should **never** be committed to Git. They are in `.gitignore` by default. Always set environment variables through your hosting platform's dashboard (Vercel, etc.).

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build TypeScript
npm run build

# Start production server
npm run start:prod

# Run ESLint
npm run lint

# Fix ESLint errors
npm run lint:fix

# Format code with Prettier
npm run prettier

# Fix formatting
npm run prettier:fix
```

## 🗄️ Database

MongoDB is used for data storage. Connection is managed via Mongoose ODM.

### Setting up MongoDB Atlas

1. Create a MongoDB Atlas account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Create a database user
4. Get connection string
5. Add to `.env`: `DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/mega-mart`

## 🔑 Authentication Flow

### Email/Password Authentication

1. User registers with email and password
2. Password is hashed with bcrypt (12 salt rounds)
3. User logs in with credentials
4. JWT tokens (access & refresh) are issued
5. Access token is used for authenticated requests
6. Refresh token is used to get new access token when expired

### Google OAuth

1. User clicks "Sign in with Google"
2. Redirected to Google authentication
3. On success, user data is retrieved from Google
4. User is created or updated in database
5. JWT tokens are issued
6. User is redirected to appropriate dashboard

## 🧪 Testing

Run tests with:

```bash
npm run test
```

## 📝 Logging

The application uses console logging. In production, consider implementing structured logging with services like:

- Winston
- Pino
- Bunyan

## 🐛 Error Handling

All errors are caught by global error handler middleware and returned in consistent format:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message",
  "data": null
}
```

## 🚀 Deployment

### Vercel Deployment

The backend is configured for deployment on Vercel using `vercel.json`.

**Steps:**

1. Install Vercel CLI: `npm i -g vercel`
2. Link project: `vercel link`
3. Set environment variables in Vercel dashboard
4. Deploy: `vercel --prod`

**Environment variables to set on Vercel:**
- `NODE_ENV=production`
- `DATABASE_URL` (MongoDB connection string)
- `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`
- `CLOUDINARY_*` variables
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- `SMTP_*` variables
- All other `.env` variables

## 📞 Support

For issues and questions, please open an issue on the repository.

## 📄 License

This project is part of the MegaMart e-commerce platform.

---

**Last Updated**: July 2026
