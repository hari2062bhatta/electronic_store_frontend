import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { IoIosSearch } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { FaShoppingCart } from "react-icons/fa";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { useNavigate } from "react-router";
import type { CartApiResponse, ICart } from "../types/product.types";
import Api from "../config/api";
// import {type ICart, type CartApiResponse } from "../types/product.types";
// import Api from "../config/api";
const Navbar = () => {
  useEffect(() => {
    getCarts();
  }, []);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [carts, setCarts] = useState<ICart[] | null>([]);
  const totalCart = carts?.reduce((total, item): number => {
    return total + item.items[0].qty;
  }, 0);

  const getCarts = async () => {
    try {
      const response = await Api.get<CartApiResponse>("/api/cart/viewcart");

      setCarts(response.data.data);
    } catch (err) {
      console.log(err);
    }
  };
  const navigate = useNavigate();
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Signup", path: "/login" },
  ];

  return (
    <nav className="relative border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          className="text-xl font-bold tracking-wide text-gray-900"
        >
          Exclusive
        </NavLink>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm transition-colors duration-200 hover:text-red-500 ${
                  isActive
                    ? "border-b-2 border-red-500 pb-1 font-medium text-red-500"
                    : "text-gray-700"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Search, Wishlist, Cart and Mobile Menu */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Search */}
          <div className="hidden items-center rounded-md bg-gray-100 px-3 py-2 sm:flex">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="w-36 bg-transparent text-sm outline-none placeholder:text-gray-500 lg:w-48"
            />
            <IoIosSearch size={20} className="text-gray-700" />
          </div>

          {/* Wishlist */}
          <NavLink
            to="/wishlist"
            className="text-gray-700 transition-colors hover:text-red-500"
            aria-label="Wishlist"
          >
            <CiHeart size={27} />
          </NavLink>

          {/* Cart */}
          <NavLink
            to="/cart"
            className="relative text-gray-700 transition-colors hover:text-red-500"
            aria-label="Shopping cart"
          >
            <FaShoppingCart size={22} />

            <span className="absolute -right-3 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-semibold text-white">{totalCart}</span>
          </NavLink>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-800 md:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <HiOutlineX size={25} />
            ) : (
              <HiOutlineMenu size={25} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="absolute left-0 top-full z-50 w-full border-t border-gray-200 bg-white shadow-md md:hidden">
          <div className="flex flex-col gap-1 px-5 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-sm transition-colors hover:bg-gray-100 ${
                    isActive ? "font-medium text-red-500" : "text-gray-700"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {/* Mobile Search */}
            <div className="mt-2 flex items-center rounded-md bg-gray-100 px-3 py-2 sm:hidden">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full bg-transparent text-sm outline-none"
              />
              <IoIosSearch size={20} />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
