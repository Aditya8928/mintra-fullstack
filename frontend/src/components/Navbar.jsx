import React, { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/userSlice";
import { Link, useNavigate } from "react-router-dom";
import mintraLogo from "../assets/mintra.png";
import { IoSearch } from "react-icons/io5";
import { FaRegUser, FaRegHeart, FaShoppingBag } from "react-icons/fa";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const userInfo = useSelector((state) => state.user.userInfo);

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef(null);

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const logoutHandler = () => {
    dispatch(logout());
    setOpen(false);
  };

  // 🔍 SEARCH SUBMIT
  const submitHandler = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/search?keyword=${search}`);
      setSearch("");
    }
  };

  return (
    <div className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="flex justify-between items-center px-4 md:px-12 py-3">
        {/* Logo */}
        <Link to="/">
          <img
            src={mintraLogo}
            alt="Myntra"
            className="h-9 w-9 md:h-10 md:w-10"
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-8 text-sm font-bold tracking-wide text-gray-800">
          {["MEN", "WOMEN", "KIDS", "HOME", "BEAUTY", "GENZ", "STUDIO"].map(
            (item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-pink-500 transition"
              >
                {item}
              </li>
            ),
          )}
        </ul>

        {/* 🔍 SEARCH (Always Top Row) */}
        <form
          onSubmit={submitHandler}
          className="flex items-center bg-gray-100 rounded-md px-3 py-2 w-[200px] sm:w-[250px] md:w-[400px] lg:w-[440px] focus-within:bg-white focus-within:border focus-within:border-gray-300 transition"
        >
          <IoSearch className="text-gray-500 text-lg" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full px-2 bg-transparent outline-none text-sm"
          />
        </form>

        {/* Right Icons */}
        <div className="flex items-center gap-5 md:gap-8 text-xs font-semibold text-gray-700">
          {/* PROFILE */}
          <div className="relative" ref={dropdownRef}>
            <div
              onClick={() => setOpen(!open)}
              className="flex flex-col items-center cursor-pointer hover:text-pink-500"
            >
              <FaRegUser className="text-lg" />
              {/* 👇 Hide Text on Mobile */}
              <span className="hidden md:block">Profile</span>
            </div>

            {open && (
              <div className="absolute right-0 mt-4 w-60 bg-white shadow-xl rounded-md p-4 text-sm z-50">
                {userInfo ? (
                  <>
                    <p className="font-semibold mb-2">Hello, {userInfo.name}</p>

                    <Link
                      to="/profile"
                      className="block py-1 hover:text-pink-500"
                      onClick={() => setOpen(false)}
                    >
                      My Profile
                    </Link>

                    <Link
                      to="/orders"
                      className="block py-1 hover:text-pink-500"
                      onClick={() => setOpen(false)}
                    >
                      My Orders
                    </Link>

                    <hr className="my-2" />

                    <button
                      onClick={logoutHandler}
                      className="block w-full text-left py-1 hover:text-pink-500"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    className="block py-1 hover:text-pink-500"
                    onClick={() => setOpen(false)}
                  >
                    Login / Signup
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* WISHLIST */}
          <Link
            to="/wishlist"
            className="relative flex flex-col items-center hover:text-pink-500"
          >
            <FaRegHeart className="text-lg" />
            <span className="hidden md:block">Wishlist</span>

            {wishlistItems.length > 0 && (
              <span className="absolute -top-1 -right-3 bg-pink-500 text-white text-[10px] px-1.5 rounded-full">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* CART */}
          <Link
            to="/cart"
            className="relative flex flex-col items-center hover:text-pink-500"
          >
            <FaShoppingBag className="text-lg" />
            <span className="hidden md:block">Bag</span>

            {totalCartItems > 0 && (
              <span className="absolute -top-1 -right-3 bg-pink-500 text-white text-[10px] px-1.5 rounded-full">
                {totalCartItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
