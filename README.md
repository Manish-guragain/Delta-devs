# Doko - Unified E-commerce Platform

A unified e-commerce platform for traditional Nepali handicrafts with user authentication, seller management, and a points system.

## Application Flow

### 1. Landing Page (`/`)
- Beautiful landing page showcasing traditional Nepali crafts
- Login/Signup buttons that redirect to the signup form

### 2. Signup/Login Page (`/signup`)
- Combined signup and login form
- After successful authentication, redirects to the main page
- Stores user data with initial Doko Points (0)

### 3. Main Page (`/main`)
- Product catalog with traditional Nepali items
- **Doko Points Button**: Shows current points balance in a popup
- **Admin Button**: Redirects to become a seller page
- Shopping cart functionality
- Points earned: 1 Doko Point = 10% of purchase value

### 4. Become Seller Page (`/become-seller`)
- Form to register as a seller/admin
- Collects store information (name, owner, phone, address, PAN/VAT)
- After submission, redirects to seller dashboard

### 5. Seller Dashboard (`/seller-dashboard`)
- Product upload functionality
- Form to add new products (name, price, description, image)
- Displays uploaded products in a grid layout

## Features

### Doko Points System
- Users earn points by purchasing items
- 1 Doko Point = 10% of the purchased product price
- Points are displayed in a popup modal
- Points persist in localStorage

### Admin/Seller System
- Replace login functionality with Admin button
- Seller registration form
- Product upload dashboard
- Store information management

### Shopping Cart
- Add products to cart
- View cart contents in modal
- Purchase functionality with points earning

## Technical Stack

- **Frontend**: React 18 with Vite
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Styling**: CSS with Tailwind-inspired classes
- **State Management**: React hooks + localStorage

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Open browser and navigate to the application

## File Structure

```
src/
├── App.jsx                 # Main app component
├── main.jsx               # Router configuration
├── styles.css             # Global styles
├── pages/
│   ├── Landing.jsx        # Landing page
│   ├── Signup.jsx         # Authentication page
│   ├── Main.jsx           # Main product catalog
│   ├── BecomeSeller.jsx   # Seller registration
│   └── SellerDashboard.jsx # Product upload dashboard
└── components/
    ├── ProductCard.jsx    # Product display component
    └── Modal.jsx          # Modal component
```

## User Journey

1. **Landing** → Click Login/Signup → **Signup Page**
2. **Signup Page** → Fill form → **Main Page**
3. **Main Page** → Click Admin → **Become Seller Page**
4. **Become Seller Page** → Fill form → **Seller Dashboard**
5. **Seller Dashboard** → Upload products → Manage inventory

The application provides a complete e-commerce experience with user authentication, seller management, and a loyalty points system.

