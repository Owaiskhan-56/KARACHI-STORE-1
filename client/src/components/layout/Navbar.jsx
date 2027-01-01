
import { Link, NavLink } from "react-router-dom";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import { Show, UserButton } from "@clerk/react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

const links = [
  { name: "HOME", path: "/" },
  { name: "PRODUCTS", path: "/products" },
];

const Navbar = () => {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#080808] text-white shadow-xl">

      {/* Gold Announcement Bar */}
      <div className="border-b border-black bg-[#D4AF37] py-2 text-center text-[9px] font-black tracking-[3px] text-black">
        PREMIUM MEN'S FASHION | KARACHI STORE
      </div>

      {/* Main Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 md:px-8">

        {/* BRAND LOGO */}
        <Link to="/" className="shrink-0">
          <h1 className="text-xl font-black tracking-wide sm:text-2xl">
            KARACHI <span className="text-[#D4AF37]">STORE</span>
          </h1>

          <div className="mt-1 flex items-center gap-2">
            <span className="h-px w-5 bg-[#D4AF37]" />
            <span className="text-[8px] tracking-[4px] text-gray-400">
              MEN'S COLLECTION
            </span>
            <span className="h-px w-5 bg-[#D4AF37]" />
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `border-b-2 py-2 text-[11px] font-bold tracking-[2px] transition duration-300 ${
                  isActive
                    ? "border-[#D4AF37] text-[#D4AF37]"
                    : "border-transparent text-gray-300 hover:border-[#D4AF37] hover:text-[#D4AF37]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* RIGHT SIDE BUTTONS */}
        <div className="flex items-center gap-4 sm:gap-6">

          {/* Wishlist */}
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative text-lg text-gray-200 transition hover:text-[#D4AF37]"
          >
            <FaHeart />

            {wishlistCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] font-bold text-black">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Shopping Cart */}
          <Link
            to="/cart"
            aria-label="Shopping Cart"
            className="relative text-lg text-gray-200 transition hover:text-[#D4AF37]"
          >
            <FaShoppingCart />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] font-bold text-black">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Signed In */}
          <Show when="signed-in">
            <Link
              to="/my-orders"
              className="hidden text-[10px] font-bold tracking-wide text-gray-300 transition hover:text-[#D4AF37] sm:block"
            >
              MY ORDERS
            </Link>

            <UserButton />
          </Show>

          {/* Signed Out */}
          <Show when="signed-out">
            <Link
              to="/sign-in"
              className="rounded-sm border border-[#D4AF37] bg-[#D4AF37] px-4 py-2 text-[10px] font-black tracking-wider text-black transition hover:bg-transparent hover:text-[#D4AF37]"
            >
              SIGN IN
            </Link>
          </Show>

        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <nav className="flex items-center justify-center gap-10 border-t border-white/10 py-3 md:hidden">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              `text-[10px] font-bold tracking-[2px] transition ${
                isActive
                  ? "text-[#D4AF37]"
                  : "text-gray-300 hover:text-[#D4AF37]"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>

    </header>
  );
};

export default Navbar;
