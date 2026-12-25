
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import CartBadge from "../cart/CartBadge";

function Navbar() {
  const { cartItems } = useCart();

  // Calculate total quantity of products in cart
  const cartCount = cartItems.reduce(
    (total, product) => total + product.quantity,
    0
  );

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-tight text-blue-600"
        >
          Shop<span className="text-slate-900">Ease.</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6">

          {/* Cart with Badge */}
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-blue-600"
                  : "text-slate-600 hover:text-blue-600"
              }`
            }
          >
            <CartBadge count={cartCount} />
          </NavLink>

          {/* Checkout */}
          <NavLink
            to="/checkout"
            className={({ isActive }) =>
              `text-sm font-medium transition ${
                isActive
                  ? "text-blue-600"
                  : "text-slate-600 hover:text-blue-600"
              }`
            }
          >
            Checkout
          </NavLink>

          {/* My Orders */}
          <NavLink
            to="/my-orders"
            className={({ isActive }) =>
              `text-sm font-medium transition ${
                isActive
                  ? "text-blue-600"
                  : "text-slate-600 hover:text-blue-600"
              }`
            }
          >
            My Orders
          </NavLink>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
