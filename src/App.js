import React, { useMemo } from "react"; // Added useMemo for professional filtering
import { useSelector, useDispatch } from "react-redux";
import { setCategory, setPriceRange } from "./redux/filterSlice";
import { toggleTheme } from "./redux/themeSlice";
import { addToCart, removeFromCart } from "./redux/cartSlice";
import {
  FaLaptop,
  FaTshirt,
  FaHeadphones,
  FaShoePrints,
  FaClock,
  FaShoppingCart,
  FaMoon,
  FaSun,
  FaTimes,
  FaGuitar,
  FaTablet,
  FaMobile,
  FaSuitcase,
  FaUserCircle,
} from "react-icons/fa"; // Vector Icons
import "./App.css"; // Importing external CSS for professional styling

const products = [
  {
    id: 1,
    name: "Gaming Laptop",
    icon: <FaLaptop />,
    category: "Electronics",
    price: 75000,
  },
  {
    id: 2,
    name: "Cotton T-Shirt",
    icon: <FaTshirt />,
    category: "Fashion",
    price: 999,
  },
  {
    id: 3,
    name: "Headphones",
    icon: <FaHeadphones />,
    category: "Electronics",
    price: 4500,
  },
  {
    id: 4,
    name: "Running Shoes",
    icon: <FaShoePrints />,
    category: "Fashion",
    price: 2500,
  },
  { id: 5, name: "Pants", category: "Fashion", price: 399 },
  {
    id: 6,
    name: "Watches",
    icon: <FaClock />,
    category: "Electronics",
    price: 1490,
  },
  { id: 7, name: "Jewellery", category: "Fashion", price: 499 },
  {
    id: 8,
    name: "Television",
    icon: <FaTablet />,
    category: "Electronics",
    price: 55000,
  },
  {
    id: 9,
    name: "Speaker",
    icon: <FaMobile />,
    category: "Electronics",
    price: 9999,
  },
  {
    id: 10,
    name: "Purse",
    icon: <FaSuitcase />,
    category: "Fashion",
    price: 1990,
  },
  { id: 11, name: "Goggles", category: "Fashion", price: 799 },
  { id: 12, name: "Western Wear", category: "Fashion", price: 899 },
  { id: 13, name: "Heels", category: "Fashion", price: 1999 },
  {
    id: 14,
    name: "Desktop computers",
    icon: <FaLaptop />,
    category: "Electronics",
    price: 25990,
  },
  {
    id: 15,
    name: "Electric guitar",
    icon: <FaGuitar />,
    category: "Electronics",
    price: 1500,
  },
];

function App() {
  const dispatch = useDispatch();

  // Redux store se states nikalna
  const { category, maxPrice } = useSelector((state) => state.filters);
  const { darkMode } = useSelector((state) => state.theme);
  const cartItems = useSelector((state) => state.cart.items);

  // Level 3 requirement, but essential for professional polish
  const filteredProducts = useMemo(() => {
    return products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        p.price <= Number(maxPrice),
    );
  }, [category, maxPrice]); // Sirf dependencies badalne par execute karega

  return (
    <div className={`app-container ${darkMode ? "dark" : "light"}`}>
      {/* PROFESSIONAL SIDEBAR */}
      <aside className="sidebar">
        <h2 className="brand-logo">ShopZone Pro</h2>

        <button
          className="theme-toggle-btn"
          onClick={() => dispatch(toggleTheme())}
        >
          {darkMode ? (
            <FaSun className="icon-light" />
          ) : (
            <FaMoon className="icon-dark" />
          )}
          <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
        </button>

        <div className="filter-group">
          <label className="filter-label">Category</label>
          <select
            className="custom-select"
            value={category}
            onChange={(e) => dispatch(setCategory(e.target.value))}
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Max Price: ₹{maxPrice}</label>
          <input
            type="range"
            className="price-slider"
            min="0"
            max="100000"
            step="500"
            value={maxPrice}
            onChange={(e) => dispatch(setPriceRange(e.target.value))}
          />
        </div>

        {/* CART WIDGET - Professional Level-1 Integration */}
        <div className="cart-widget">
          <h3>
            <FaShoppingCart /> My Cart ({cartItems.length})
          </h3>
          {cartItems.length === 0 ? (
            <p className="cart-empty-text">Cart is empty</p>
          ) : (
            <div className="cart-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="item-details">
                    <span className="item-icon">
                      {item.icon || <FaUserCircle />}
                    </span>
                    <span className="item-name">
                      {item.name} - ₹{item.price}
                    </span>
                  </div>
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="remove-btn"
                  >
                    <FaTimes />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>

      {/* PRODUCT CONTENT AREA - Professional Level-2 Presentation */}
      <main className="main-content">
        <h1>Featured Products</h1>
        <p className="product-count">
          Showing {filteredProducts.length} products
        </p>

        <div className="product-grid">
          {filteredProducts.map((p) => (
            <div key={p.id} className="product-card">
              <div className="product-header">
                {p.icon || <FaUserCircle />} {/* Default icon if missing */}
                <h3 className="product-name">{p.name}</h3>
              </div>
              <p className="product-category">{p.category}</p>
              <div className="product-footer">
                <span className="product-price">₹{p.price}</span>
                <button
                  className="add-cart-btn"
                  onClick={() => dispatch(addToCart(p))}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="no-products-found">
            <h3>Oops! No products found in this range.</h3>
            <p>Try increasing the price range or changing categories.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
