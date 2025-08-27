import { useState } from "react";
import { Award, Shield, Truck, ShoppingCart, Eye, X, User } from "lucide-react";
import Admin from "./admin.jsx";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Traditional Doko",
    price: 1500,
    image: "./public/",
    description:
      "Handwoven bamboo basket, perfect for carrying goods in mountainous terrain",
  },
  {
    id: 2,
    name: "Khukuri Knife",
    price: 3500,
    image: "/traditional-nepali-khukuri-knife-curved-blade.png",
    description:
      "Authentic Nepali curved knife with wooden handle, symbol of Gurkha bravery",
  },
  {
    id: 3,
    name: "Dhaka Topi",
    price: 800,
    image: "/traditional-nepali-dhaka-topi-hat-colorful-pattern.png",
    description:
      "Traditional Nepali cap with intricate geometric patterns representing unity",
  },
  {
    id: 4,
    name: "Madal Drum",
    price: 2500,
    image: "/traditional-nepali-madal-drum-wooden-percussion.png",
    description:
      "Traditional wooden drum, the heartbeat of Nepali folk music and celebrations",
  },
  {
    id: 5,
    name: "Thangka Painting",
    price: 5000,
    image: "/traditional-tibetan-thangka-painting-buddha-art.png",
    description:
      "Sacred Buddhist art on canvas, meditation aid following ancient traditions",
  },
  {
    id: 6,
    name: "Pashmina Shawl",
    price: 2200,
    image: "/nepali-pashmina-shawl-soft-wool-colorful.png",
    description:
      "Luxurious soft wool shawl from Himalayan goats, symbol of mountain craftsmanship",
  },
];

export default function Home() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="home-container">
      <Navigation
        ion
        cartItemCount={cartItemCount}
        onCartClick={() => setShowCart(!showCart)}
        onLoginClick={() => setShowAuth(true)}
      />

      <main className="home-main">
        <section className="hero-section">
          <div className="hero-content">
            <div>
              <div className="hero-badge">🏔️ Authentic Himalayan Crafts</div>
              <h1 className="hero-title">
                Discover Nepal's{" "}
                <span className="highlight">Cultural Treasures</span>
              </h1>
              <p className="hero-subtitle">
                Each piece tells a story of ancient traditions, skilled
                artisans, and the rich cultural heritage of the Himalayas
              </p>
            </div>

            <div className="hero-features">
              <div className="feature-card">
                <Award className="icon" />
                <span>Authentic Crafts</span>
              </div>
              <div className="feature-card">
                <Shield className="icon" />
                <span>Quality Guaranteed</span>
              </div>
              <div className="feature-card">
                <Truck className="icon" />
                <span>Worldwide Shipping</span>
              </div>
            </div>
          </div>
        </section>

        <div className="content-grid">
          <div className="products-section">
            <div className="section-header">
              <h2>Featured Collections</h2>
              <p>Handpicked traditional items with rich cultural stories</p>
            </div>
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </div>
        </div>

        <footer className="footer">
          <div className="footer-content">
            <h3>Supporting Nepali Artisans</h3>
            <p>
              Every purchase directly supports traditional craftspeople and
              helps preserve centuries-old techniques for future generations
            </p>
          </div>
        </footer>
      </main>

      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </div>
  );
}

//

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="product-image"
        />

        <div className="image-overlay" />

        <span className="badge">Authentic</span>

        <button className="icon-button">
          <Eye size={16} />
        </button>
      </div>

      <div className="product-content">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-description">{product.description}</p>

        <div className="product-price">
          Rs. {product.price.toLocaleString()}
        </div>
      </div>

      <div className="product-footer">
        <button className="btn btn-outline">
          <Eye size={16} className="icon" />
          Details
        </button>

        <button
          className="btn btn-primary"
          onClick={() => onAddToCart(product)}
        >
          <ShoppingCart size={16} className="icon" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}

//

function AuthModal({ isOpen, onClose }) {
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("signup");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onClose();
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Welcome to Nepal Crafts</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === "login" ? "active" : ""}`}
            onClick={() => setActiveTab("login")}
          >
            Login
          </button>
          <button
            className={`tab-btn ${activeTab === "signup" ? "active" : ""}`}
            onClick={() => setActiveTab("signup")}
          >
            Sign Up
          </button>
        </div>

        {activeTab === "login" && (
          <div className="tab-content">
            <form onSubmit={handleSubmit} className="form">
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </button>
            </form>
            <p className="forgot-password">
              <a href="#">Forgot password?</a>
            </p>
          </div>
        )}

        {activeTab === "signup" && (
          <div className="tab-content">
            <form onSubmit={handleSubmit} className="form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input id="name" placeholder="Your full name" required />
              </div>
              <div className="form-group">
                <label htmlFor="signup-email">Email</label>
                <input
                  id="signup-email"
                  type="email"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="signup-password">Password</label>
                <input
                  id="signup-password"
                  type="password"
                  placeholder="••••••••"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="confirm-password">Confirm Password</label>
                <input
                  id="confirm-password"
                  type="password"
                  placeholder="••••••••"
                  required
                />
              </div>
              <button
                type="submit"
                className="btn btn-gold"
                disabled={isLoading}
              >
                {isLoading ? "Creating account..." : "Create Account"}
              </button>
            </form>
          </div>
        )}

        <div className="modal-footer">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </div>
      </div>
    </div>
  );
}

//

export function Navigation({ cartItemCount, onCartClick, onLoginClick }) {
  return (
    <header className="nav-header">
      <div className="nav-container">
        <div className="nav-logo">
          <div className="nav-logo-icon">🏔️</div>
          <div>
            <h1 className="nav-title">Nepal Crafts</h1>
            <p className="nav-subtitle">Authentic Handicrafts</p>
          </div>
        </div>

        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">admin</a>
          <a href="#">Leaderboard</a>
          <a href="#">Contact</a>
          
        </nav>

        <div className="nav-actions">
          <button className="btn btn-login" onClick={onLoginClick}>
            <User size={18} /> <span className="btn-text">Login</span>
          </button>

          <button className="btn btn-cart" onClick={onCartClick}>
            <ShoppingCart size={18} />
            <span className="btn-text">Cart</span>
            {cartItemCount > 0 && (
              <span className="cart-badge">{cartItemCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
