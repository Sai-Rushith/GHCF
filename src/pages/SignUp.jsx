import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

import {
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Flame,
  ShieldCheck,
  Utensils,
} from "lucide-react";

import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

import { auth } from "../firebasee";

import logo from "../assets/logo.PNG";
import googleLogo from "../assets/google.png";

function Signup() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const serverURL = process.env.REACT_APP_SERVER_URL || "http://localhost:5000";

  // Update form values
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Allow only digits in phone number
    if (name === "phone" && !/^\d*$/.test(value)) {
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      general: "",
    }));
  };

  // Validate form
  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (form.name.trim().length < 2) {
      newErrors.name = "Name must contain at least 2 characters";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Mobile number is required";
    } else if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters";
    }

    return newErrors;
  };

  // Redirect after successful authentication
  const redirectAfterSignup = () => {
    const requestedPath = searchParams.get("redirect");

    const redirect =
      requestedPath &&
      requestedPath.startsWith("/") &&
      !requestedPath.startsWith("//")
        ? requestedPath
        : "/";

    navigate(redirect, { replace: true });
  };

  // Normal email and password signup
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        `${serverURL}/api/auth/signup`,
        {
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone,
          password: form.password,
        },
        {
          withCredentials: true,
        },
      );

      if (!response.data.success || !response.data.user) {
        throw new Error(response.data.message || "Registration failed");
      }

      // Save the user in Redux
      dispatch(setUserData(response.data.user));

      localStorage.setItem("token", JSON.stringify(response.data.token));
      localStorage.setItem("user", JSON.stringify(response.data.user));
      // Backend has already created the authentication cookie
      redirectAfterSignup();
    } catch (error) {
      console.error("Signup error:", error);

      setErrors({
        general:
          error.response?.data?.message ||
          error.message ||
          "Unable to create your account. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  // Google signup
  const handleGoogleSignup = async () => {
    // Your current User registration flow requires a phone number.
    if (!/^\d{10}$/.test(form.phone)) {
      setErrors({
        phone:
          "Enter your 10-digit mobile number before continuing with Google",
      });
      return;
    }

    setGoogleLoading(true);
    setErrors({});

    try {
      const provider = new GoogleAuthProvider();

      provider.setCustomParameters({
        prompt: "select_account",
      });

      // Open Google account selection popup
      const result = await signInWithPopup(auth, provider);

      // Get Firebase ID token
      const idToken = await result.user.getIdToken();

      // Send token to backend for verification
      const response = await axios.post(
        `${serverURL}/api/auth/google-auth`,
        {
          idToken,
          phone: form.phone,
        },
        {
          withCredentials: true,
        },
      );

      if (!response.data.success || !response.data.user) {
        throw new Error(response.data.message || "Google signup failed");
      }

      dispatch(setUserData(response.data.user));

      redirectAfterSignup();
    } catch (error) {
      console.error("Google signup error:", error);

      const firebaseMessages = {
        "auth/popup-closed-by-user": "Google sign-in was cancelled.",
        "auth/popup-blocked":
          "Your browser blocked the Google popup. Please allow popups and try again.",
        "auth/network-request-failed": "Network error. Please try again.",
      };

      setErrors({
        general:
          error.response?.data?.message ||
          firebaseMessages[error.code] ||
          error.message ||
          "Google signup failed. Please try again.",
      });
    } finally {
      setGoogleLoading(false);
    }
  };

  // Guest access
  const handleGuest = () => {
    navigate("/");
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#101010] text-white">
      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl lg:grid-cols-2">
        {/* LEFT BRANDING PANEL */}
        <section className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between p-12 xl:p-16">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=1400')",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-black/75 to-orange-950/60" />

          <div className="relative z-10">
            <Link to="/">
              <img
                src={logo}
                alt="Granny's Hot Chick"
                className="h-24 w-auto object-contain"
              />
            </Link>

            <div className="mt-16">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-2">
                <Flame className="h-4 w-4 text-orange-500" />

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                  The ultimate chicken experience
                </span>
              </div>

              <h1 className="mt-8 text-5xl font-black uppercase leading-[1.08] xl:text-6xl">
                GOOD FOOD.
                <span className="block text-orange-500">GREAT MOOD.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-7 text-gray-300">
                Join the Granny's family. Discover bold flavours, crispy moments
                and your new favourite food.
              </p>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-6 border-t border-white/20 pt-6">
            <div className="flex items-center gap-2">
              <Utensils className="h-5 w-5 text-orange-500" />
              <span className="text-xs font-semibold text-gray-200">
                DINE IN
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-orange-500" />
              <span className="text-xs font-semibold text-gray-200">
                BOLD FLAVOURS
              </span>
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-orange-500" />
              <span className="text-xs font-semibold text-gray-200">
                EASY ORDERING
              </span>
            </div>
          </div>
        </section>

        {/* RIGHT SIGNUP PANEL */}
        <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">
            {/* MOBILE LOGO */}
            <div className="mb-7 text-center lg:hidden">
              <Link to="/">
                <img
                  src={logo}
                  alt="Granny's Hot Chick"
                  className="mx-auto h-20 w-auto object-contain"
                />
              </Link>
            </div>

            {/* HEADING */}
            <div className="mb-7">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-500">
                Become a part of Granny's
              </p>

              <h2 className="mt-3 text-3xl font-black uppercase sm:text-4xl">
                CREATE ACCOUNT
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Sign up to explore our menu and enjoy your favourite food.
              </p>
            </div>

            {/* GENERAL ERROR */}
            {errors.general && (
              <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {errors.general}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* FULL NAME */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-gray-200"
                >
                  Full Name
                </label>

                <div
                  className={`flex items-center rounded-lg border bg-[#191919] px-4 transition focus-within:border-orange-500 ${
                    errors.name ? "border-red-500" : "border-white/10"
                  }`}
                >
                  <UserRound className="h-5 w-5 shrink-0 text-orange-500" />

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none placeholder:text-gray-600"
                  />
                </div>

                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                )}
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-gray-200"
                >
                  Email Address
                </label>

                <div
                  className={`flex items-center rounded-lg border bg-[#191919] px-4 transition focus-within:border-orange-500 ${
                    errors.email ? "border-red-500" : "border-white/10"
                  }`}
                >
                  <Mail className="h-5 w-5 shrink-0 text-orange-500" />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    autoComplete="email"
                    className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none placeholder:text-gray-600"
                  />
                </div>

                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                )}
              </div>

              {/* PHONE */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold text-gray-200"
                >
                  Mobile Number
                </label>

                <div
                  className={`flex items-center rounded-lg border bg-[#191919] px-4 transition focus-within:border-orange-500 ${
                    errors.phone ? "border-red-500" : "border-white/10"
                  }`}
                >
                  <Phone className="h-5 w-5 shrink-0 text-orange-500" />

                  <span className="border-r border-white/10 pr-3 text-sm text-gray-400">
                    +91
                  </span>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    autoComplete="tel-national"
                    className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none placeholder:text-gray-600"
                  />
                </div>

                {errors.phone && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
                )}
              </div>

              {/* PASSWORD */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-gray-200"
                >
                  Create Password
                </label>

                <div
                  className={`flex items-center rounded-lg border bg-[#191919] px-4 transition focus-within:border-orange-500 ${
                    errors.password ? "border-red-500" : "border-white/10"
                  }`}
                >
                  <LockKeyhole className="h-5 w-5 shrink-0 text-orange-500" />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none placeholder:text-gray-600"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-gray-500 hover:text-orange-500"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.password}
                  </p>
                )}

                <p className="mt-2 text-[11px] text-gray-500">
                  Password must contain at least 6 characters.
                </p>
              </div>

              {/* TERMS */}
              <p className="text-[11px] leading-5 text-gray-500">
                By creating an account, you agree to our{" "}
                <Link to="/privacy" className="text-orange-500 hover:underline">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link to="/terms" className="text-orange-500 hover:underline">
                  Terms & Conditions
                </Link>
                .
              </p>

              {/* CREATE ACCOUNT */}
              <button
                type="submit"
                disabled={loading || googleLoading}
                className="group flex w-full items-center justify-center gap-3 rounded-lg bg-orange-600 py-4 text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-orange-900/20 transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    CREATE ACCOUNT
                    <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>

            {/* DIVIDER */}
            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/10" />

              <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                OR
              </span>

              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* GOOGLE SIGNUP */}
            <button
              type="button"
              onClick={handleGoogleSignup}
              disabled={loading || googleLoading}
              className="flex w-full items-center justify-center gap-3 rounded-lg border border-white/20 bg-[#191919] py-3.5 text-sm font-bold text-white transition hover:border-orange-500 hover:bg-[#222] disabled:opacity-60"
            >
              {googleLoading ? (
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                <img
                  src={googleLogo}
                  alt="Google"
                  className="h-5 w-5 object-contain"
                />
              )}

              {googleLoading
                ? "Connecting to Google..."
                : "Continue with Google"}
            </button>

            {/* GUEST */}
            <button
              type="button"
              onClick={handleGuest}
              className="mt-3 w-full rounded-lg border border-white/10 py-3.5 text-sm font-semibold text-gray-400 transition hover:border-white/30 hover:text-white"
            >
              Continue as Guest
            </button>

            {/* LOGIN LINK */}
            <p className="mt-7 text-center text-sm text-gray-400">
              Already have an account?
              <Link
                to="/login"
                className="ml-2 font-bold text-orange-500 transition hover:text-orange-400"
              >
                Sign In
              </Link>
            </p>

            {/* SECURITY MESSAGE */}
            <div className="mt-9 flex items-center justify-center gap-2 text-xs text-gray-600">
              <ShieldCheck size={15} className="text-orange-500" />
              Your account is protected with secure authentication.
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Signup;
