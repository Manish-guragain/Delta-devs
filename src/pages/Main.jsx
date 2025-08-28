import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Award, Shield, Truck, ShoppingCart, Eye, X, User, Crown, Coins } from "lucide-react";
import "./Main.css";

const products = [
  {
    id: 1,
    name: "Traditional Doko",
    price: 1500,
    image: "./public/doko.jpg",
    description:
      "Handwoven bamboo basket, perfect for carrying goods in mountainous terrain",
  },
  {
    id: 2,
    name: "Khukuri",
    price: 3500,
    image: "./public/khukuri.jpg",
    description:
      "Authentic Nepali curved knife with wooden handle, symbol of Gurkha bravery",
  },
  {
    id: 3,
    name: "Dhaka Topi",
    price: 800,
    image: "./public/dhakatopi.png",
    description:
      "Traditional Nepali cap with intricate geometric patterns representing unity",
  },
  {
    id: 4,
    name: "Madal Drum",
    price: 2500,
    image: "./public/madal.png",
    description:
      "Traditional wooden drum, the heartbeat of Nepali folk music and celebrations",
  },
  {
    id: 5,
    name: "Thanka Painting",
    price: 5000,
    image: "./public/thankapainting.jpg",
    description:
      "Sacred Buddhist art on canvas, meditation aid following ancient traditions",
  },
  {
    id: 6,
    name: "Pashmina Shawl",
    price: 2200,
    image: "./public/pasmina.jpg",
    description:
      "Luxurious soft wool shawl from Himalayan goats, symbol of mountain craftsmanship",
  },

   {
    id: 7,
    name: "Guru Rinpoche Statue",
    price: 5000,
    image: "./public/murti.png",
    description:
      "Sacred Buddhist art on canvas, meditation aid following ancient traditions",
  },
  {
    id: 8,
    name: "Prayer Flags",
    price: 2200,
    image: "./public/prayerflags.jpg",
    description:
      "Luxurious soft wool shawl from Himalayan goats, symbol of mountain craftsmanship",
  },

    {
    id: 9,
    name: "Dalo",
    price: 5000,
    image: "./public/dalo1.png",
    description:
      "Sacred Buddhist art on canvas, meditation aid following ancient traditions",
  },
  {
    id: 10,
    name: "Statue",
    price: 2200,
    image: "./public/statue.jpg",
    description:
      "Luxurious soft wool shawl from Himalayan goats, symbol of mountain craftsmanship",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showDokoPoints, setShowDokoPoints] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [user, setUser] = useState(null);
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('dokoUser');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const addToCart = (product) => {
    if (!user) {
      setShowLoginModal(true);
      setIsLogin(true);
      return;
    }
    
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

  const handleDetailsClick = () => {
    if (!user) {
      setShowLoginModal(true);
      setIsLogin(true);
      return;
    }
    // Handle details view logic here
     window.open(
    "https://sketchfab.com/3d-models/doko-low-poly-optimized-8c2e9eaf91804073880836085f2134f0",
    "_blank" // opens in a new tab
  );
  };

  const purchaseItems = () => { 
    if (cartItems.length === 0) return;
    
    const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const pointsEarned = Math.floor(totalAmount * 0.1); // 10% of purchase price
    
    // Update user's doko points
    const updatedUser = { ...user, dokoPoints: user.dokoPoints + pointsEarned };
    localStorage.setItem('dokoUser', JSON.stringify(updatedUser));
    setUser(updatedUser);
    
    // Clear cart
    setCartItems([]);
    setShowCart(false);
    
    alert(`Purchase successful! You earned ${pointsEarned} Doko Points!`);
  };

  const handleAdminClick = () => {
    navigate('/become-seller');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (!isLogin && !formData.name.trim()) newErrors.name = 'Name is required';
    return newErrors;
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) return setErrors(newErrors);

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Store user data in localStorage
      const userData = {
        name: formData.name,
        email: formData.email,
        dokoPoints: 0,
        isLoggedIn: true
      };
      localStorage.setItem('dokoUser', JSON.stringify(userData));
      
      alert(isLogin ? 'Logged in successfully!' : 'Account created successfully!');
      setFormData({ name: '', email: '', password: '' });
      setShowLoginModal(false);
      setUser(userData);
    } catch {
      alert('Something went wrong. Try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeLoginModal = () => {
    setShowLoginModal(false);
    setFormData({ name: '', email: '', password: '' });
    setErrors({});
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="main-page">
      <div className="home-container">
        <Navigation
          cartItemCount={cartItemCount}
          onCartClick={() => setShowCart(!showCart)}
          onDokoPointsClick={() => setShowDokoPoints(true)}
          onAdminClick={handleAdminClick}
          user={user}
        />

        <main className="home-main">
          <section className="main-hero-section">
            <div className="main-hero-content">
              <div>
                <div className="main-hero-badge">🏔️ Authentic Himalayan Crafts</div>
                <h1 className="main-hero-title">
                  Discover Nepal's{" "}
                  <span className="highlight">Cultural Treasures</span>
                </h1>
                <p className="main-hero-subtitle">
                  Each piece tells a story of ancient traditions, skilled
                  artisans, and the rich cultural heritage of the Himalayas
                </p>
              </div>

              <div className="main-hero-features">
                <div className="main-feature-card">
                  <Award className="icon" />
                  <span>Authentic Crafts</span>
                </div>
                <div className="main-feature-card">
                  <Shield className="icon" />
                  <span>Quality Guaranteed</span>
                </div>
                <div className="main-feature-card">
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
                    onDetailsClick={handleDetailsClick}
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

        {/* Cart Modal */}
        {showCart && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2>Shopping Cart</h2>
                <button className="close-btn" onClick={() => setShowCart(false)}>
                  <X size={20} />
                </button>
              </div>
              <div className="modal-content">
                {cartItems.length === 0 ? (
                  <p>Your cart is empty</p>
                ) : (
                  <>
                    {cartItems.map((item) => (
                      <div key={item.id} className="cart-item">
                        {/* <img src={./public/dolo.jpg} alt={item.name} className="cart-item-image" /> */}
                        <div className="cart-item-details">
                          <h4>{item.name}</h4>
                          <p>Rs. {item.price.toLocaleString()} x {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                    <div className="cart-total">
                      <strong>Total: Rs. {cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString()}</strong>
                    </div>
                    <button className="btn btn-primary" onClick={purchaseItems}>
                      Purchase Items
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Doko Points Modal */}
        {showDokoPoints && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2>Doko Points</h2>
                <button className="close-btn" onClick={() => setShowDokoPoints(false)}>
                  <X size={20} />
                </button>
              </div>
              <div className="modal-content">
                <div className="doko-points-display">
                  <Coins size={48} className="points-icon" />
                  <h3>{user?.dokoPoints || 0} Doko Points</h3>
                  <p>Earn 1 Doko Point for every 10% of your purchase value!</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Login Modal */}
        {showLoginModal && (
          <div className="login-modal-overlay" onClick={closeLoginModal}>
            <div className="login-modal" onClick={(e) => e.stopPropagation()}>
              <div className="login-modal-header">
                <h2>{isLogin ? 'Log In' : 'Sign Up'}</h2>
                <button className="login-modal-close" onClick={closeLoginModal}>×</button>
              </div>

              <form className="login-modal-form" onSubmit={handleLoginSubmit}>
                {!isLogin && (
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`form-input ${errors.name ? 'error' : ''}`}
                      disabled={isSubmitting}
                    />
                    {errors.name && <span className="error-message">{errors.name}</span>}
                  </div>
                )}

                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    disabled={isSubmitting}
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`form-input ${errors.password ? 'error' : ''}`}
                    disabled={isSubmitting}
                  />
                  {errors.password && <span className="error-message">{errors.password}</span>}
                </div>

                <button type="submit" className="signup-button" disabled={isSubmitting}>
                  {isSubmitting ? (isLogin ? 'Logging In...' : 'Creating Account...') : (isLogin ? 'Log In' : 'Sign Up')}
                </button>

                <p className="login-link">
                  {isLogin ? (
                    <>Don't have an account? <button type="button" className="link-button" onClick={() => setIsLogin(false)}>Sign Up</button></>
                  ) : (
                    <>Already have an account? <button type="button" className="link-button" onClick={() => setIsLogin(true)}>Log In</button></>
                  )}
                </p>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

//

function ProductCard({ product, onAddToCart, onDetailsClick }) {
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
        <button className="btn btn-outline" onClick={onDetailsClick}>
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

export function Navigation({ cartItemCount, onCartClick, onDokoPointsClick, onAdminClick, user }) {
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
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>

        <div className="nav-actions">
          <button className="btn btn-doko-points" onClick={onDokoPointsClick}>
            <Coins size={18} />
            <span className="btn-text">Doko Points</span>
            {user?.dokoPoints > 0 && (
              <span className="doko-points-badge">{user.dokoPoints}</span>
            )}
          </button>

          <button className="btn btn-cart" onClick={onCartClick}>
            <ShoppingCart size={18} />
            <span className="btn-text">Cart</span>
            {cartItemCount > 0 && (
              <span className="cart-badge">{cartItemCount}</span>
            )}
          </button>

          <button className="btn btn-admin" onClick={onAdminClick}>
            <Crown size={18} /> <span className="btn-text">Admin</span>
          </button>
        </div>
      </div>
    </header>
  );
}
