# Simply Natural - Plant Store 🌿

A beautiful, modern e-commerce plant store built with the MERN stack (MongoDB, Express, React, Node.js). Inspired by clean, minimalist design principles for selling plants and cacti online.

## Features

- ✨ Modern, responsive design with green nature theme
- 🏠 Hero banner with call-to-action
- 🛍️ Product catalog with filtering by category
- 🛒 Shopping cart functionality
- ⭐ Product ratings and reviews display
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Clean UI with smooth animations and transitions
- 📄 Multiple pages: Home, Shop, About, Contact
- 🌱 Featured products section
- 🏷️ Category browsing (Plants & Cactus)

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS
- dotenv

### Frontend
- React 19
- React Router DOM
- Axios
- Custom CSS (no UI framework dependencies)
- Context API for state management

## Project Structure

```
MajorProject/
├── backend/
│   ├── models/
│   │   └── Product.js
│   ├── routes/
│   │   └── userRouter.js
│   ├── .env
│   ├── server.js
│   ├── seedData.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── Components/
    │   │   ├── Header.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Hero.jsx
    │   │   └── ProductCard.jsx
    │   ├── Pages/
    │   │   ├── Home.jsx
    │   │   ├── Shop.jsx
    │   │   ├── About.jsx
    │   │   ├── Contact.jsx
    │   │   └── Cart.jsx
    │   ├── context/
    │   │   └── cartContext.jsx
    │   ├── App.jsx
    │   └── index.css
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally on port 27017)
- npm or yarn

### Step 1: Clone the Repository
```bash
cd "D:\MERN stack\MERN\MajorProject"
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 3: Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### Step 4: Configure Environment Variables
The backend `.env` file is already configured with:
```
MONGO_URI=mongodb://localhost:27017/plantstore
JWT_SECRET=your_jwt_secret
PORT=5000
```

### Step 5: Seed the Database
```bash
cd ../backend
node seedData.js
```

This will populate your MongoDB database with 12 sample products (plants and cacti).

### Step 6: Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Windows (if MongoDB is installed as a service)
net start MongoDB

# Or start manually
mongod
```

### Step 7: Start the Backend Server
```bash
cd backend
npm start
```
The backend will run on `http://localhost:5000`

### Step 8: Start the Frontend Development Server
```bash
cd frontend
npm run dev
```
The frontend will run on `http://localhost:5173` (Vite default port)

## Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Browse the home page with hero banner and featured products
3. Click "Shop Now" or navigate to the Shop page to view all products
4. Filter products by category (All, Plants, Cactus)
5. Add products to your cart
6. View your cart and manage quantities
7. Explore the About and Contact pages

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create a new product (admin)

## Product Schema

```javascript
{
  name: String (required),
  price: Number (required),
  category: String (required),
  image: String (required),
  description: String,
  shortDescription: String,
  inStock: Boolean (default: true),
  rating: Number (0-5, default: 5),
  reviews: Number (default: 0),
  isFeatured: Boolean (default: false),
  isNew: Boolean (default: false),
  timestamps: true
}
```

## Features in Detail

### Home Page
- Eye-catching hero banner with plant imagery
- Featured products grid (6 items)
- Category cards for browsing
- About section preview

### Shop Page
- All products display
- Category sidebar filter
- Product count display
- Responsive product grid

### Product Cards
- Product image with hover effects
- Star ratings
- Price display
- Quick "Add to Cart" button on hover
- "New" badge for new products

### Shopping Cart
- View all cart items
- Update quantities with +/- buttons
- Remove items
- Order summary with subtotal and total
- Continue shopping link
- Empty cart state with call-to-action

### About Page
- Company story
- Mission statement with icon cards
- Values and benefits list
- Multiple image sections

### Contact Page
- Contact form
- Business information (address, phone, email, hours)
- Icon-based contact details

## Color Scheme

- Primary Green: `#5a7d5f`
- Dark Green: `#3a5a40`
- Light Green: `#a3b18a`
- Accent Green: `#588157`
- Background: `#fefefe`
- Text Dark: `#2d3436`
- Text Light: `#636e72`

## Typography

- Font Family: Poppins (Google Fonts)
- Weights: 300, 400, 500, 600, 700

## Responsive Breakpoints

- Desktop: > 968px
- Tablet: 768px - 968px
- Mobile: < 768px

## Future Enhancements

- User authentication and login
- Product search functionality
- Product detail pages
- Wishlist feature
- Checkout and payment integration
- Order history
- Admin dashboard for product management
- Product reviews and ratings submission
- Email notifications
- Image upload for products

## Credits

- Plant images from Unsplash
- Icons: Unicode emoji characters
- Design inspiration: websitedemos.net/plant-store-02

## License

This project is for educational purposes.

## Contact

For questions or support, visit the Contact page or email info@simplynatural.com

---

Built with ❤️ and 🌿 by Simply Natural Team
