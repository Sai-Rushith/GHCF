import React, { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  Menu,
  X,
  ShoppingCart,
  ChevronDown,
  LogOut,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import logoo from "../assets/logo.PNG";

export default function Navbar() {
  const { userData, city } = useSelector((state) => state.user || {});

  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const dropdownRef = useRef(null);
  const mobileRef = useRef(null);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "Outlets", path: "/locations" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    function onDoc(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }

      if (mobileRef.current && !mobileRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", onDoc);

    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  // Existing logout functionality
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const isLoggedIn = userData && userData.token;

  return (
    <header className="sticky top-0 z-50 bg-[#0b0b0b] border-b border-orange-500/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* LOGO */}
          <Link to="/" className="flex items-center shrink-0">
            <img
              src={logoo}
              alt="Granny's Hot Chick"
              className="h-36 w-auto object-contain"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="relative text-sm font-semibold text-gray-300 transition duration-200 hover:text-orange-500 group"
              >
                {item.name}

                <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-orange-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3">
            {/* CUSTOMER CITY */}
            {city && (
              <div className="hidden md:flex items-center gap-2 rounded-lg border border-orange-500/30 bg-[#191919] px-3 py-2">
                <MapPin className="w-4 h-4 text-orange-500" />

                <div className="max-w-[120px]">
                  <p className="text-[9px] uppercase tracking-wider text-gray-500">
                    Your Location
                  </p>

                  <p className="truncate text-xs font-semibold text-white">
                    {city}
                  </p>
                </div>
              </div>
            )}

            {/* CART */}
            <Link
              to="/cart"
              className="relative p-2 text-gray-300 hover:text-orange-500 transition"
            >
              <ShoppingCart className="w-5 h-5" />

              <span className="absolute -top-0.5 -right-0.5 bg-orange-600 text-white text-[10px] rounded-full min-w-4 h-4 flex items-center justify-center">
                0
              </span>
            </Link>

            {/* LOGIN / SIGNUP OR PROFILE */}
            {isLoggedIn ? (
              /* LOGGED IN PROFILE */
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setOpen((s) => !s)}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-[#191919] px-2 py-1.5 hover:border-orange-500 transition"
                  aria-haspopup="true"
                  aria-expanded={open}
                >
                  <img
                    src={userData.image}
                    alt={userData.fullName || "User"}
                    className="h-9 w-9 rounded-full object-cover border-2 border-orange-500"
                  />

                  <span className="hidden sm:inline max-w-24 truncate text-sm font-semibold text-white">
                    {userData.fullName}
                  </span>

                  <ChevronDown className="w-4 h-4 text-orange-500" />
                </button>

                {open && (
                  <div className="absolute right-0 mt-3 w-52 overflow-hidden rounded-xl border border-white/10 bg-[#191919] shadow-2xl">
                    <div className="border-b border-white/10 px-4 py-3">
                      <p className="text-sm font-bold text-white">
                        {userData.fullName}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {userData.email}
                      </p>
                    </div>

                    {userData.role === "admin" && (
                      <Link
                        to="/admin"
                        onClick={() => setOpen(false)}
                        className="block px-4 py-3 text-sm text-gray-300 hover:bg-[#292929] hover:text-orange-500"
                      >
                        Admin Dashboard
                      </Link>
                    )}

                    {userData.role === "user" && (
                      <>
                        <Link
                          to="/profile"
                          onClick={() => setOpen(false)}
                          className="block px-4 py-3 text-sm text-gray-300 hover:bg-[#292929] hover:text-orange-500"
                        >
                          My Profile
                        </Link>

                        <Link
                          to="/orders"
                          onClick={() => setOpen(false)}
                          className="block px-4 py-3 text-sm text-gray-300 hover:bg-[#292929] hover:text-orange-500"
                        >
                          My Orders
                        </Link>
                      </>
                    )}

                    <button
                      className="flex w-full items-center gap-2 border-t border-white/10 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10"
                      onClick={handleLogout}
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* NOT LOGGED IN */
              <div className="hidden sm:flex items-center gap-3">
                <Link
                  to="/login"
                  className="rounded-lg border border-orange-500 px-4 py-2 text-sm font-bold text-orange-500 hover:bg-orange-500 hover:text-white transition"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="rounded-lg border border-orange-500 px-4 py-2 text-sm font-bold text-orange-500 hover:bg-orange-500 hover:text-white transition"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* ORDER NOW */}
            <Link
              to="/menu"
              className="hidden sm:block rounded-lg bg-orange-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-600/20 hover:bg-orange-500 transition"
            >
              Order Now
            </Link>

            {/* MOBILE MENU BUTTON */}
            <button
              className="lg:hidden p-2 text-orange-500"
              onClick={() => setMobileOpen((s) => !s)}
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div
          ref={mobileRef}
          className="lg:hidden border-t border-orange-500/20 bg-[#111315] shadow-xl"
        >
          <div className="px-5 py-5 space-y-4">
            {/* CURRENT CITY */}
            {city && (
              <div className="flex items-center gap-3 rounded-lg bg-[#202020] p-3">
                <MapPin className="w-5 h-5 text-orange-500" />

                <div>
                  <p className="text-[10px] uppercase text-gray-500">
                    Your Location
                  </p>

                  <p className="text-sm font-semibold text-white">{city}</p>
                </div>
              </div>
            )}

            {/* NAV LINKS */}
            <nav className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-semibold text-gray-300 hover:bg-orange-500/10 hover:text-orange-500 transition"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* AUTHENTICATION */}
            <div className="border-t border-white/10 pt-4">
              {isLoggedIn ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={userData.image}
                      alt="Profile"
                      className="h-11 w-11 rounded-full border-2 border-orange-500 object-cover"
                    />

                    <div>
                      <p className="text-sm font-bold text-white">
                        {userData.fullName}
                      </p>

                      <p className="text-xs text-gray-400">{userData.email}</p>
                    </div>
                  </div>

                  {userData.role === "admin" && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-sm text-gray-300"
                    >
                      Admin Dashboard
                    </Link>
                  )}

                  {userData.role === "user" && (
                    <>
                      <Link
                        to="/profile"
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 text-sm text-gray-300"
                      >
                        My Profile
                      </Link>

                      <Link
                        to="/orders"
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 text-sm text-gray-300"
                      >
                        My Orders
                      </Link>
                    </>
                  )}

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 py-2 text-sm font-semibold text-red-400"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex gap-3">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-lg border border-orange-500 py-3 text-center text-sm font-bold text-orange-500"
                  >
                    Login
                  </Link>

                  <Link
                    to="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-lg bg-orange-600 py-3 text-center text-sm font-bold text-white"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            {/* MOBILE ORDER BUTTON */}
            <Link
              to="/menu"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg bg-orange-600 py-3 text-center font-bold text-white hover:bg-orange-500 transition"
            >
              ORDER FOOD →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
