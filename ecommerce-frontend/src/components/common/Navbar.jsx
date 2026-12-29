
import { useState } from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";

function Navbar() {
  const { wishlist } = useWishlist();
  const { cartItems } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="bg-gray-100 shadow-md px-5 py-4">
      <div className="flex justify-between items-center">

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl font-bold text-purple-800"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex justify-center items-center gap-8 w-full">

          <Link to="/" className="hover:text-purple-700 font-medium">
            Home
          </Link>

          <Link to="/products" className="hover:text-purple-700 font-medium">
            Products
          </Link>

          <Link
            to="/wishlist"
            className="hover:text-purple-700 font-medium flex items-center gap-2"
          >
            Wishlist ❤️
            <span className="bg-purple-700 text-white text-xs px-2 py-1 rounded-full">
              {wishlist.length}
            </span>
          </Link>

          <Link
            to="/cart"
            className="hover:text-purple-700 font-medium flex items-center gap-2"
          >
            Cart 🛒
            <span className="bg-purple-700 text-white text-xs px-2 py-1 rounded-full">
              {cartCount}
            </span>
          </Link>

          <Link to="/my-orders" className="hover:text-purple-700 font-medium">
            My Orders
          </Link>

          <Link to="/login" className="hover:text-purple-700 font-medium">
            Login
          </Link>

        </div>

        {/* Mobile Brand */}
        <span className="md:hidden font-bold text-purple-800">
          ShopEase
        </span>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="flex flex-col gap-4 mt-5 md:hidden border-t pt-4">

          <Link to="/" onClick={closeMenu}>Home</Link>

          <Link to="/products" onClick={closeMenu}>Products</Link>

          <Link to="/wishlist" onClick={closeMenu}>
            Wishlist ❤️ ({wishlist.length})
          </Link>

          <Link to="/cart" onClick={closeMenu}>
            Cart 🛒 ({cartCount})
          </Link>

          <Link to="/my-orders" onClick={closeMenu}>
            My Orders
          </Link>

          <Link to="/login" onClick={closeMenu}>Login</Link>

        </div>
      )}
    </nav>
  );
}

export default Navbar;
