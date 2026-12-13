import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useSearchParams, Link } from "react-router-dom";

import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Flame,
  ShieldCheck,
  Utensils,
} from "lucide-react";

import logo from "../assets/logo.PNG";

function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const serverURL = process.env.REACT_APP_API_URL || "http://localhost:5000";

  // Update form values
  const handleChange = (e) => {
    const { name, value } = e.target;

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

  // Frontend validation
  const validate = () => {
    const newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    }

    return newErrors;
  };

  // Login API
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
        `${serverURL}/api/auth/login`,
        {
          email: form.email.trim(),
          password: form.password,
        },
        {
          withCredentials: true,
        },
      );

      if (!response.data.success || !response.data.user) {
        throw new Error(response.data.message || "Login failed");
      }

      // Store the authenticated user in Redux
      dispatch(setUserData(response.data.user));
         localStorage.setItem("token", JSON.stringify(response.data.token))
    localStorage.setItem("user", JSON.stringify(response.data.user))
      // Redirect to the requested page, or home
      const requestedPath = searchParams.get("redirect");

      const redirect =
        requestedPath &&
        requestedPath.startsWith("/") &&
        !requestedPath.startsWith("//")
          ? requestedPath
          : "/";

      navigate(redirect, { replace: true });
    } catch (error) {
      console.error("Login error:", error);

      setErrors({
        general:
          error.response?.data?.message ||
          error.message ||
          "Unable to sign in. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  // Continue without logging in
  const handleGuest = () => {
    navigate("/");
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#101010] text-white">
      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl lg:grid-cols-2">
        {/* LEFT SIDE - BRANDING AND FOOD IMAGE */}
        <section className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between p-12 xl:p-16">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1400')",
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

            <div className="mt-20">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-2">
                <Flame className="h-4 w-4 text-orange-500" />

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                  The ultimate chicken experience
                </span>
              </div>

              <h1 className="mt-8 text-5xl font-black uppercase leading-[1.08] xl:text-6xl">
                CHICKEN
                <span className="block text-orange-500">SOO HOT</span>
                <span className="block">SOO GOOD.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-7 text-gray-300">
                Bold flavours. Crispy moments. Your favourite Granny's Hot Chick
                experience is just one step away.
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
                GREAT TASTE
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

        {/* RIGHT SIDE - LOGIN FORM */}
        <section className="flex items-center justify-center px-5 py-12 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">
            {/* MOBILE LOGO */}
            <div className="mb-9 text-center lg:hidden">
              <Link to="/">
                <img
                  src={logo}
                  alt="Granny's Hot Chick"
                  className="mx-auto h-20 w-auto object-contain"
                />
              </Link>
            </div>

            {/* HEADING */}
            <div className="mb-9">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-500">
                Welcome to Granny's
              </p>

              <h2 className="mt-3 text-3xl font-black uppercase sm:text-4xl">
                WELCOME BACK!
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Sign in to your account and get back to your favourite flavours.
              </p>
            </div>

            {/* GENERAL ERROR */}
            {errors.general && (
              <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {errors.general}
              </div>
            )}

            {/* LOGIN FORM */}
            <form onSubmit={handleSubmit} className="space-y-6">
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
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    autoComplete="email"
                    className="w-full bg-transparent px-3 py-4 text-sm text-white outline-none placeholder:text-gray-600"
                  />
                </div>

                {errors.email && (
                  <p className="mt-2 text-xs text-red-400">{errors.email}</p>
                )}
              </div>

              {/* PASSWORD */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-semibold text-gray-200"
                  >
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold text-orange-500 transition hover:text-orange-400"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <div
                  className={`flex items-center rounded-lg border bg-[#191919] px-4 transition focus-within:border-orange-500 ${
                    errors.password ? "border-red-500" : "border-white/10"
                  }`}
                >
                  <LockKeyhole className="h-5 w-5 shrink-0 text-orange-500" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full bg-transparent px-3 py-4 text-sm text-white outline-none placeholder:text-gray-600"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-gray-500 transition hover:text-orange-500"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-2 text-xs text-red-400">{errors.password}</p>
                )}
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-lg bg-orange-600 py-4 text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-orange-900/20 transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Signing In...
                  </>
                ) : (
                  <>
                    SIGN IN
                    <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>

            {/* DIVIDER */}
            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/10" />

              <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                OR
              </span>

              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* GUEST LOGIN */}
            <button
              type="button"
              onClick={handleGuest}
              className="w-full rounded-lg border border-white/20 bg-transparent py-4 text-sm font-bold text-white transition hover:border-orange-500 hover:bg-orange-500/10"
            >
              Continue as Guest
            </button>

            {/* SIGNUP */}
            <p className="mt-8 text-center text-sm text-gray-400">
              Don't have an account?
              <Link
                to="/signup"
                className="ml-2 font-bold text-orange-500 transition hover:text-orange-400"
              >
                Create Account
              </Link>
            </p>

            {/* BOTTOM MESSAGE */}
            <div className="mt-12 flex items-center justify-center gap-2 text-xs text-gray-600">
              <ShieldCheck size={15} className="text-orange-500" />
              Your account is protected with secure authentication.
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Login;
