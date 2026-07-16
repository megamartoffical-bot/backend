# MegaMart Backend API

A comprehensive Express.js backend for the MegaMart e-commerce platform with authentication, product management, vendor management, and payment integration.

## 📑 Table of Contents

- [Features](#-features)
- [Prerequisites](#-prerequisites)
- [Installation](#️-installation)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [CORS Configuration](#-cors-configuration)
- [Environment Loading](#-environment-loading)
- [Available Scripts](#-available-scripts)
- [Database](#️-database)
- [Authentication Flow](#-authentication-flow)
- [Testing](#-testing)
- [Error Handling](#-error-handling)
- [Security](#-security-considerations)
- [Database Schema](#-database-schema-highlights)
- [Deployment](#-deployment)
- [CI/CD Pipeline](#-cicd-pipeline-recommended)
- [Troubleshooting](#-common-issues--solutions)
- [Resources](#-useful-resources)
- [Support](#-support)

## 🚀 Features

- **Authentication**: JWT-based authentication with NextAuth support and session management
- **User Management**: Admin, Vendor, and Customer roles with role-based access control (RBAC)
- **Product Management**: Full CRUD operations with inventory tracking, attributes, and variants
- **Shop/Vendor Management**: Multi-vendor support with shop profiles and analytics
- **Order Management**: Complete order lifecycle with status tracking and fulfillment
- **Payment Integration**: SSL Commerce payment gateway with transaction validation
- **File Uploads**: Cloudinary integration for optimized image management
- **Email Notifications**: SMTP-based system for order confirmations and notifications
- **CORS Support**: Configured for local development and production domains
- **Passport.js**: Social authentication (Google OAuth 2.0) with auto user creation
- **Category & Tag Management**: Hierarchical categories and flexible product tagging
- **Brand Management**: Brand profiles and filtering
- **Analytics & Dashboard**: Admin dashboard with key metrics and reports
- **Fraud Detection**: Integration-ready fraud checking system
- **Coupon & Discount System**: Promotional code management
- **Review & Rating System**: Customer feedback management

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
- `POST /api/v1/auth/register` - Register new user (email/password)
- `POST /api/v1/auth/login` - User login with credentials
- `POST /api/v1/auth/logout/:id` - User logout and session cleanup
- `GET /api/v1/auth/me` - Get current authenticated user
- `GET /api/v1/auth/google` - Initiate Google OAuth flow
- `GET /api/v1/auth/google/callback` - Google OAuth callback handler

### User Management
- `GET /api/v1/users` - Get all users (admin only)
- `GET /api/v1/users/:id` - Get user details
- `PUT /api/v1/users/:id` - Update user profile
- `PUT /api/v1/users/:id/password` - Change password
- `PUT /api/v1/users/:id/role` - Update user role (admin only)

### Products
- `GET /api/v1/products` - Get all products (with filtering, sorting, pagination)
- `POST /api/v1/products` - Create new product (vendor/admin)
- `GET /api/v1/products/:id` - Get product details
- `PUT /api/v1/products/:id` - Update product (vendor/admin)
- `DELETE /api/v1/products/:id` - Delete product (vendor/admin)
- `GET /api/v1/products/:id/reviews` - Get product reviews
- `POST /api/v1/products/:id/reviews` - Add product review

### Categories
- `GET /api/v1/categories` - Get all categories (hierarchical)
- `POST /api/v1/categories` - Create category (admin)
- `GET /api/v1/categories/:id` - Get category details
- `PUT /api/v1/categories/:id` - Update category (admin)
- `DELETE /api/v1/categories/:id` - Delete category (admin)

### Brands
- `GET /api/v1/brands` - Get all brands
- `POST /api/v1/brands` - Create brand (admin)
- `GET /api/v1/brands/:id` - Get brand details
- `PUT /api/v1/brands/:id` - Update brand (admin)
- `DELETE /api/v1/brands/:id` - Delete brand (admin)

### Tags
- `GET /api/v1/tags` - Get all tags
- `POST /api/v1/tags` - Create tag (admin)
- `PUT /api/v1/tags/:id` - Update tag (admin)
- `DELETE /api/v1/tags/:id` - Delete tag (admin)

### Orders
- `GET /api/v1/orders` - Get user's orders (paginated)
- `POST /api/v1/orders` - Create new order
- `GET /api/v1/orders/:id` - Get order details
- `PUT /api/v1/orders/:id/status` - Update order status
- `PUT /api/v1/orders/:id/cancel` - Cancel order
- `GET /api/v1/orders/:id/invoice` - Generate order invoice

### Payment
- `POST /api/v1/payment/init-ssl` - Initialize SSL Commerce payment
- `POST /api/v1/payment/ssl-success` - Payment success callback
- `POST /api/v1/payment/ssl-fail` - Payment failure callback
- `POST /api/v1/payment/ssl-cancel` - Payment cancellation callback
- `POST /api/v1/payment/ssl-ipn` - Instant Payment Notification

### Vendors/Shops
- `GET /api/v1/shops` - Get all shops (with filters)
- `POST /api/v1/shops` - Create shop (vendor)
- `GET /api/v1/shops/:id` - Get shop details and analytics
- `PUT /api/v1/shops/:id` - Update shop info (vendor)
- `DELETE /api/v1/shops/:id` - Delete shop (vendor)
- `GET /api/v1/shops/:id/products` - Get shop's products
- `GET /api/v1/shops/:id/analytics` - Get shop analytics

### Dashboard & Analytics
- `GET /api/v1/dashboard/admin` - Admin dashboard data
- `GET /api/v1/dashboard/vendor` - Vendor dashboard data
- `GET /api/v1/analytics/sales` - Sales analytics
- `GET /api/v1/analytics/products` - Product performance

### Coupons
- `GET /api/v1/coupons` - Get active coupons
- `POST /api/v1/coupons` - Create coupon (admin)
- `POST /api/v1/coupons/validate` - Validate coupon code
- `PUT /api/v1/coupons/:id` - Update coupon (admin)
- `DELETE /api/v1/coupons/:id` - Delete coupon (admin)

### Settings
- `GET /api/v1/settings` - Get site settings
- `PUT /api/v1/settings` - Update site settings (admin)
- `GET /api/v1/settings/logo` - Get site logo
- `POST /api/v1/settings/logo` - Upload site logo (admin)

### Upload
- `POST /api/v1/upload/image` - Upload single image
- `POST /api/v1/upload/multiple` - Upload multiple images
- `POST /api/v1/sign-image` - Get signed URL for Cloudinary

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

## 🔐 Security Considerations

### Password Security
- Passwords are hashed using bcrypt with 12 salt rounds
- Never store plain text passwords
- Implement password strength validation

### JWT Security
- Access tokens expire in 7 days
- Refresh tokens expire in 30 days
- Tokens are stored in httpOnly cookies
- Use strong, random secrets for JWT

### Input Validation
- All inputs are validated using Zod schemas
- Sanitization is performed on user inputs
- SQL injection and NoSQL injection prevention through Mongoose

### Authentication
- All protected routes require valid JWT token
- Role-based access control (RBAC) implemented
- Session management with express-session

### API Security
- Rate limiting recommended for production
- HTTPS enforced in production
- CORS configured with whitelist
- helmet.js recommended for additional headers

## 📊 Database Schema Highlights

### User Schema
```
- Email (unique)
- Password (hashed)
- Role (admin, vendor, customer)
- Profile information
- Created/Updated timestamps
```

### Product Schema
```
- Title, description, price
- Category, brand, tags
- Stock/inventory
- Images (Cloudinary URLs)
- Vendor/Shop reference
- Created/Updated timestamps
```

### Order Schema
```
- Order items (products, quantity, price)
- Customer information
- Shipping address
- Payment status
- Order status (pending, processing, shipped, delivered)
- Total amount
- Timestamps
```

### Shop Schema
```
- Shop name, description, logo
- Vendor user reference
- Contact information
- Bank details
- Rating/reviews
- Created/Updated timestamps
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
- `GOOGLE_CALLBACK_URL=https://backend.mega-mart.store/api/auth/google/callback`
- `FRONTEND_URL=https://mega-mart.store`
- `FRONTEND_URL_ADMIN=https://admin.mega-mart.store`
- `SMTP_*` variables (email configuration)
- `SSL_*` variables (payment gateway)
- `EXPRESS_SESSION` (session secret)
- `BCRYPT_SALT_ROUNDS=12`

### Environment File Management

**For development:**
- Use `.env` file locally (never commit to Git)
- Copy from `.env.example` and fill in values

**For production:**
- Set variables directly in Vercel dashboard
- Never commit `.env.production` to Git
- Backend automatically loads production config when `NODE_ENV=production`

## 🔄 CI/CD Pipeline (Recommended)

Set up GitHub Actions for automated testing and deployment:

```yaml
name: Deploy Backend
on:
  push:
    branches: [main]
    paths: ['backend/**']

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm install
      - run: npm run build
      - run: npm run lint
      - uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## 📞 Common Issues & Solutions

### Issue: CORS errors
**Solution**: Ensure the frontend URL is in the CORS whitelist in `src/app/app.ts`

### Issue: MongoDB connection fails
**Solution**: Check DATABASE_URL format and IP whitelist in MongoDB Atlas

### Issue: Cloudinary uploads fail
**Solution**: Verify Cloudinary credentials and API key permissions

### Issue: Google OAuth not working
**Solution**: Check redirect URI matches exactly in Google Console and `.env`

### Issue: Email not sending
**Solution**: Enable "Less secure app access" or use App Password for Gmail

## 📚 Useful Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc7519)
- [OWASP Security Guidelines](https://owasp.org/)
- [MongoDB Best Practices](https://docs.mongodb.com/manual/)
- [Vercel Deployment Guide](https://vercel.com/docs)

## 📞 Support

For issues and questions, please open an issue on the repository or contact the development team.

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📄 License

This project is part of the MegaMart e-commerce platform.

---

**Last Updated**: July 2026  
**Backend Version**: 1.0.0  
**Maintained by**: MegaMart Development Team
