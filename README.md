# 🛍️ Shop App - Modern E-Commerce Platform

A professional, full-featured e-commerce platform built with the MERN stack, featuring a Myntra-style design with advanced payment integration and customer review system.

![Platform Status](https://img.shields.io/badge/status-production--ready-brightgreen)
![Tech Stack](https://img.shields.io/badge/stack-MERN-blue)
![Payment Methods](https://img.shields.io/badge/payments-3%20methods-orange)

## ✨ Features

### 🛒 E-Commerce Core
- **55 Premium Products** across 11 categories (Audio, Wearables, Gaming, Computers, Mobile Accessories, Smart Home, Computer Accessories, Storage Devices, Monitors & Displays, Cameras & Photography, Office Electronics)
- **High-Quality Images** from Unsplash for professional appearance
- **Product Details** with descriptions, pricing, and ratings
- **Shopping Cart** with add/remove/update quantity functionality
- **Order Management** with complete order history

### 💳 Advanced Payment Integration
- **Credit/Debit Cards** - Visa, Mastercard, RuPay support
- **UPI Payment** - Google Pay, PhonePe, Paytm, Amazon Pay
- **Net Banking** - 6 major Indian banks (SBI, HDFC, ICICI, Axis, Kotak, PNB)
- **Secure Forms** with validation and error handling
- **Payment Modals** with professional UI

### ⭐ Customer Reviews
- **Star Rating System** (1-5 stars)
- **Review Comments** with timestamps
- **User Authentication** required for reviews
- **One Review Per User** per product
- **Dynamic Rating Calculation** based on all reviews

### 🔐 User Authentication
- **JWT-based Authentication** for secure sessions
- **User Registration** with email and password
- **Login System** with persistent sessions
- **Protected Routes** for checkout and orders
- **User Profile** management

### 🎨 Modern UI/UX
- **Myntra-Style Design** with clean, professional aesthetic
- **Ant Design Components** for consistent UI
- **Fully Responsive** - works on desktop, tablet, and mobile
- **Smooth Animations** and hover effects
- **Toast Notifications** for user feedback
- **Loading States** for better UX

### 📦 Checkout Experience
- **3-Step Process**: Shipping → Payment → Review & Pay
- **Progress Indicator** showing current step
- **Address Validation** for shipping details
- **Price Breakdown** with subtotal, shipping, GST (18%)
- **Order Summary** with product images
- **Free Shipping** on orders above ₹100

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **Ant Design** - Professional component library
- **Zustand** - Lightweight state management
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **dotenv** - Environment variables

## 📊 Project Statistics

| Metric | Value |
|--------|-------|
| Total Products | 55 |
| Categories | 11 |
| Price Range | ₹1,299 - ₹2,12,399 |
| Payment Methods | 3 (Card, UPI, Net Banking) |
| Average Rating | 4.7/5.0 |
| Tech Stack | MERN |

## 🛠️ Installation & Setup

### Prerequisites
- **Node.js** (v16 or higher recommended)
- **MongoDB** (v4.4 or higher, running locally on port 27017)
- **npm** (v7 or higher)

### Step 1: Install Dependencies
You can install dependencies for the root, backend, and frontend in one single command from the project root directory:
```bash
npm run install-all
```
This script will sequentially run `npm install` in the root folder, the `backend` folder, and the `frontend` folder.

### Step 2: Environment Variables Setup
Create a `.env` file in the `backend` directory with the following variables:
```env
NODE_ENV=development
PORT=5001
MONGO_URL=mongodb://localhost:27017/shopping-platform
JWT_SECRET=your_jwt_secret_key_here
PAYPAL_CLIENT_ID=your_paypal_client_id
```
*(Note: Port 5001 is used here because port 5000 is commonly occupied by system services like PostgreSQL on Windows.)*

### Step 3: Seed the Database
To populate the local MongoDB database with **55 premium products** (including real images, specifications, discount categories, and ratings), run:
```bash
cd backend
node seed_products.js
```
You should see the message: `55 products seeded successfully`.

### Step 4: Run the Project
To start both the backend server and the frontend Vite development server concurrently with a single command, run this from the project root:
```bash
npm run dev
```

- **Frontend Server**: Runs on `http://localhost:5173`
- **Backend API Server**: Runs on `http://localhost:5001` (proxied in the frontend API configurations)

## 📖 Usage Guide

### For Users

1. **Browse Products**
   - Visit `http://localhost:5173`
   - Scroll through 32 premium products
   - Click on any product for details

2. **Create Account**
   - Click "Register" in header
   - Fill in name, email, password
   - Click "Register" to create account

3. **Add to Cart**
   - View product details
   - Click "Add to Cart"
   - Cart badge updates automatically

4. **Checkout**
   - Click cart icon or "Proceed to Checkout"
   - Fill shipping address
   - Select payment method (Card/UPI/Net Banking)
   - Review order and complete payment

5. **Write Reviews**
   - Login to your account
   - Navigate to product detail page
   - Scroll to "Customer Reviews"
   - Select rating and write comment
   - Submit review

### For Developers

#### API Endpoints

**Authentication:**
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (protected)

**Products:**
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products/:id/reviews` - Create review (protected)

**Orders:**
- `POST /api/orders` - Create new order (protected)
- `GET /api/orders/myorders` - Get user orders (protected)
- `GET /api/orders/:id` - Get order by ID (protected)

**Cart:**
- Managed on frontend with Zustand

## 🎯 Key Features Demonstration

### Payment Methods

**1. Credit/Debit Card**
```
Card Number: 1234 5678 9012 3456
Expiry: 12/25
CVV: 123
Name: Test User
```

**2. UPI**
```
UPI ID: testuser@paytm
```

**3. Net Banking**
```
Select Bank: HDFC Bank / SBI / ICICI / etc.
```

### Test Shipping Address
```
Address: 123 MG Road
City: Mumbai
PIN Code: 400001
Country: India
```

## 📁 Project Structure

```
shopping-platform/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Auth middleware
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   ├── seed_products.js # Database seeding
│   └── server.js        # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── store/       # Zustand stores
│   │   ├── services/    # API services
│   │   └── App.jsx      # Main app component
│   └── index.html       # HTML template
├── DEMO_GUIDE.md        # Comprehensive demo guide
├── MYNTRA_UPGRADE.md    # Upgrade documentation
└── README.md            # This file
```

## 🎓 Perfect for Capstone Projects

This platform demonstrates:
- ✅ Full-stack MERN development
- ✅ RESTful API design
- ✅ User authentication & authorization
- ✅ Payment gateway integration
- ✅ Database design & management
- ✅ Modern UI/UX design
- ✅ State management
- ✅ Form validation
- ✅ Error handling
- ✅ Responsive design
- ✅ Production-ready code structure

## 🔧 Troubleshooting

### Products not showing?
```bash
cd backend
node seed_products.js
```

### Can't login?
- Check MongoDB is running
- Verify `.env` file exists with correct values
- Check backend server is running on port 5001

### Payment not working?
- Ensure you're logged in
- Verify cart has items
- Check shipping address is filled
- This is a simulated payment (no real transactions)

### Reviews not appearing?
- Must be logged in to submit reviews
- Can only submit one review per product
- Check backend server logs for errors

## 📝 Available Scripts

### Backend
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
node seed.js       # Seed sample data
node seed_products.js  # Seed 55 products
```

### Frontend
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```

## 🚀 Deployment

### Backend (Heroku/Railway/Render)
1. Set environment variables
2. Connect MongoDB Atlas
3. Deploy backend
4. Note the backend URL

### Frontend (Vercel/Netlify)
1. Update API URL in frontend
2. Build production bundle
3. Deploy to hosting platform

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ using the MERN stack

## 🙏 Acknowledgments

- **Ant Design** for beautiful UI components
- **Unsplash** for high-quality product images
- **MongoDB** for flexible database
- **React** for powerful UI library

---

## 📞 Support

For issues or questions, please open an issue in the repository.

---

**Status: Production Ready** 🎉

This e-commerce platform is fully functional with modern features matching industry standards like Myntra, Flipkart, and Amazon!
