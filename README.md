# STAR NETWORK - ISP Business Website

A complete ISP business website with admin panel built with Next.js 14, MongoDB, and TailwindCSS.

## 🚀 Features

- **Public Website**
  - Homepage with hero section, packages, notices, and testimonials
  - Internet packages listing
  - Coverage area information
  - About page
  - Contact page with contact information
  - Support center
  - Bill payment page with payment methods
  - FTP services listing

- **Admin Panel**
  - JWT-based authentication with HTTP-only cookies
  - Dashboard with statistics
  - Package management (CRUD)
  - Coverage area management
  - Contact information management
  - Payment methods management
  - Testimonials management
  - Notices management
  - FTP services management
  - Settings management (key-value store)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Styling**: TailwindCSS + DaisyUI
- **Authentication**: JWT with HTTP-only cookies
- **Deployment**: Vercel-ready

## 📋 Prerequisites

- Node.js 18+ installed
- MongoDB database (MongoDB Atlas or local)
- npm or yarn package manager

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "ISP WEBSITE"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```
   
   Update the `.env` file with your actual values:
   ```env
   MONGODB_URI="your-mongodb-connection-string"
   ADMIN_EMAIL="your-admin-email@example.com"
   ADMIN_PASSWORD_HASH="your-bcrypt-hashed-password"
   JWT_SECRET="your-very-strong-random-secret"
   NEXT_PUBLIC_SITE_NAME="STAR NETWORK"
   NEXT_PUBLIC_BASE_URL="http://localhost:3000"
   ```

4. **Generate admin password hash**
   
   To generate a bcrypt hash for your admin password, you can use Node.js:
   ```bash
   node -e "const bcrypt = require('bcryptjs'); bcrypt.hash('your-password', 10).then(hash => console.log(hash));"
   ```
   
   Or use an online bcrypt generator and update `ADMIN_PASSWORD_HASH` in your `.env` file.

5. **Add logo**
   
   Replace the placeholder logo at `/public/star-logo.png` with your actual STAR NETWORK logo. The logo should be a square image (recommended: 200x200px or larger). A placeholder SVG logo is also available at `/public/star-logo.svg` which you can replace.

## 🚀 Running the Application

1. **Development mode**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000) in your browser.

2. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## 🔐 Admin Access

- **Admin Login URL**: `/admin/login`
- Use the email and password configured in your `.env` file
- Default credentials (from `.env.example`):
  - Email: `shamimahommad@gmail.com`
  - Password: Check the `ADMIN_PASSWORD_HASH` in `.env` - you'll need to generate a hash for your actual password

## 📁 Project Structure

```
/app
  /page.tsx              # Public homepage
  /packages              # Public packages page
  /coverage              # Public coverage page
  /about                 # About page
  /contact               # Contact page
  /support               # Support page
  /pay-bill              # Bill payment page
  /ftp                   # FTP services page
  /admin                 # Admin panel pages
    /login               # Admin login
    /dashboard           # Admin dashboard
    /packages            # Package management
    /coverage            # Coverage management
    /contact             # Contact info management
    /payment-methods     # Payment methods management
    /testimonials        # Testimonials management
    /notices             # Notices management
    /ftp                 # FTP management
    /settings            # Settings management
  /api                   # API routes
    /auth/login          # Login endpoint
    /packages            # Packages CRUD
    /coverage            # Coverage CRUD
    /contact             # Contact CRUD
    /payment-methods     # Payment methods CRUD
    /settings            # Settings CRUD
    /testimonials        # Testimonials CRUD
    /notices             # Notices CRUD
    /ftp                 # FTP CRUD

/models                  # Mongoose models
/lib                     # Utility functions
  /mongo.ts             # MongoDB connection
  /auth.ts              # Authentication helpers
/components             # React components
  /Navbar.tsx           # Navigation bar
  /Footer.tsx            # Footer component
/styles                 # Global styles
  /globals.css          # TailwindCSS imports
```

## 🎨 Branding

- **Primary Color**: #0000FF (Blue)
- **Text Color**: #0C0C0C (Dark Gray)
- **Background**: #F9FAFB (Light Gray)
- **Fonts**: Inter + Poppins

## 📝 API Endpoints

All API endpoints require admin authentication (except GET requests for public data):

- `GET /api/packages` - Get all packages
- `POST /api/packages` - Create package (admin)
- `PUT /api/packages/[id]` - Update package (admin)
- `DELETE /api/packages/[id]` - Delete package (admin)

Similar patterns for:
- `/api/coverage`
- `/api/contact`
- `/api/payment-methods`
- `/api/settings`
- `/api/testimonials`
- `/api/notices`
- `/api/ftp`

## 🚢 Deployment to Vercel

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Import project to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository

3. **Configure environment variables**
   - Add all variables from your `.env` file in Vercel's project settings
   - Update `NEXT_PUBLIC_BASE_URL` to your Vercel domain

4. **Deploy**
   - Vercel will automatically deploy on every push to main branch
   - Or click "Deploy" to deploy immediately

## 🔒 Security Notes

- Never commit your `.env` file to version control
- Use strong, random values for `JWT_SECRET`
- Keep your MongoDB connection string secure
- Regularly update dependencies for security patches
- Use HTTPS in production (automatically handled by Vercel)

## 📄 License

This project is proprietary software for STAR NETWORK.

## 🤝 Support

For issues or questions, please contact the development team.

---

Built with ❤️ for STAR NETWORK

