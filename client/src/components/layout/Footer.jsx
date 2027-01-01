
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaShoppingBag,
  FaTruck,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-16 bg-[#090909] text-white">

      {/* Gold Line */}
      <div className="h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div>
            <Link to="/" className="text-2xl font-black tracking-wider">
              KARACHI <span className="text-[#D4AF37]">STORE</span>
            </Link>

            <p className="mt-2 text-xs tracking-[4px] text-gray-400">
              MEN'S COLLECTION
            </p>

            <p className="mt-6 max-w-xs text-sm leading-7 text-gray-400">
              Upgrade your wardrobe with premium men's fashion.
              Discover your style with Karachi Store.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-gray-700 transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center border border-gray-700 transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black"
              >
                <FaFacebookF />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-6 font-bold tracking-widest text-[#D4AF37]">
              QUICK LINKS
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link to="/" className="transition hover:text-[#D4AF37]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition hover:text-[#D4AF37]">
                  Shop Men
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="transition hover:text-[#D4AF37]">
                  My Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition hover:text-[#D4AF37]">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/my-orders" className="transition hover:text-[#D4AF37]">
                  My Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* CATEGORIES */}
          <div>
            <h3 className="mb-6 font-bold tracking-widest text-[#D4AF37]">
              MEN'S FASHION
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link to="/products?category=tshirts" className="hover:text-[#D4AF37]">
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link to="/products?category=shirts" className="hover:text-[#D4AF37]">
                  Casual Shirts
                </Link>
              </li>
              <li>
                <Link to="/products?category=hoodies" className="hover:text-[#D4AF37]">
                  Hoodies
                </Link>
              </li>
              <li>
                <Link to="/products?category=jeans" className="hover:text-[#D4AF37]">
                  Jeans
                </Link>
              </li>
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="mb-6 font-bold tracking-widest text-[#D4AF37]">
              OUR SERVICES
            </h3>

            <ul className="space-y-5 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <FaTruck className="text-[#D4AF37]" />
                Fast Delivery
              </li>

              <li className="flex items-center gap-3">
                <FaShieldAlt className="text-[#D4AF37]" />
                Secure Shopping
              </li>

              <li className="flex items-center gap-3">
                <FaShoppingBag className="text-[#D4AF37]" />
                Cash on Delivery
              </li>

              <li className="flex items-center gap-3">
                <FaHeadset className="text-[#D4AF37]" />
                Customer Support
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-14 border-t border-white/10 pt-7 text-center">

          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-[#D4AF37]">
              Karachi Store
            </span>
            . All Rights Reserved.
          </p>

          <p className="mt-3 text-xs tracking-widest text-gray-600">
            STYLE • QUALITY • CONFIDENCE
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
