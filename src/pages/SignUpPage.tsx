import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import {
  Eye,
  EyeOff,
  ArrowRight,
  BookOpen,
  PlayCircle,
  Users,
  ShieldCheck,
} from 'lucide-react';

interface FormData {
  full_name: string;
  email: string;
  password: string;
  confirm_password: string;
  agreed_to_terms: boolean;
}

interface FormErrors {
  full_name?: string;
  email?: string;
  password?: string;
  confirm_password?: string;
  agreed_to_terms?: string;
}

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.full_name.trim()) {
    errors.full_name = 'Full name is required';
  } else if (data.full_name.trim().length < 2) {
    errors.full_name = 'Name must be at least 2 characters';
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!data.password) {
    errors.password = 'Password is required';
  } else if (data.password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  }

  if (!data.confirm_password) {
    errors.confirm_password = 'Please confirm your password';
  } else if (data.password !== data.confirm_password) {
    errors.confirm_password = 'Passwords do not match';
  }

  if (!data.agreed_to_terms) {
    errors.agreed_to_terms = 'Please accept the terms to continue';
  }

  return errors;
}

const SignUpPage: React.FC = () => {
  const navigate = useNavigate();
  const { signUpWithEmail } = useAuth();

  const [formData, setFormData] = useState<FormData>({
    full_name: '',
    email: '',
    password: '',
    confirm_password: '',
    agreed_to_terms: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    try {
      const { error } = await signUpWithEmail(
        formData.email.trim(),
        formData.password,
        formData.full_name.trim()
      );

      if (error) {
        const message = error.message.toLowerCase();

        if (
          message.includes('already registered') ||
          message.includes('already exists') ||
          message.includes('user already registered')
        ) {
          setErrors({
            email:
              'This email is already registered. Please log in.',
          });
        } else {
          toast.error(
            error.message || 'Unable to create your account.'
          );
        }

        return;
      }

      toast.success('Account created successfully!');

      navigate('/dashboard', { replace: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fbfaf8] text-[#1c1d1f] flex flex-col">

      {/* =====================================================
          HEADER
      ====================================================== */}
      <header className="h-[70px] bg-white border-b border-[#1c1d1f] flex items-center px-6 md:px-12 lg:px-44 shrink-0">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0"
        >
          <div className="w-[38px] h-[38px] rounded-[9px] bg-[#2d2d2d] flex items-center justify-center">
            <BookOpen
              size={21}
              strokeWidth={2}
              className="text-white"
            />
          </div>

          <span className="text-[23px] font-bold tracking-[-0.7px]">
            LearnHub
          </span>
        </Link>

        {/* Categories */}
        <Link
          to="/categories"
          className="hidden md:flex items-center gap-2 ml-8 text-[15px] text-[#1c1d1f] hover:text-[#ff4d4f] transition"
        >
          <BookOpen size={17} strokeWidth={1.8} />
          Categories
        </Link>

        {/* Search */}
        <div className="hidden lg:flex ml-6 flex-1 max-w-[720px]">
          <div className="w-full h-[48px] border border-[#333] rounded-full flex items-center px-4 bg-white">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-[#666] mr-3"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>

            <span className="text-[#9aa0aa] text-[16px]">
              Search for anything
            </span>
          </div>
        </div>

        {/* Right Navigation */}
        <nav className="ml-auto flex items-center gap-7 text-[15px]">

          <Link
            to="/teach"
            className="hidden xl:block hover:text-[#ff4d4f] transition"
          >
            Teach on LearnHub
          </Link>

          <Link
            to="/explore"
            className="hidden md:block hover:text-[#ff4d4f] transition"
          >
            Explore
          </Link>

          <Link
            to="/login"
            className="border border-[#333] px-5 py-2.5 font-semibold hover:bg-[#f3f3f3] transition"
          >
            Log In
          </Link>

        </nav>
      </header>

      {/* =====================================================
          MAIN
      ====================================================== */}
      <main className="flex-1 flex items-center px-6 md:px-10 lg:px-20 xl:px-44 py-12">

        <div className="w-full max-w-[1140px] mx-auto grid lg:grid-cols-[1fr_480px] gap-16 xl:gap-24 items-center">

          {/* =================================================
              LEFT HERO
          ================================================== */}
          <section className="hidden lg:block">

            <div className="max-w-[570px]">

              {/* Small badge */}
              <div className="inline-flex items-center gap-2 border border-[#aaa] bg-[#f3f1ed] rounded-full px-4 py-2 mb-7">

                <PlayCircle
                  size={17}
                  strokeWidth={1.8}
                />

                <span className="text-[14px] font-semibold">
                  Learn without limits
                </span>

              </div>

              {/* Main heading */}
              <h1 className="text-[64px] xl:text-[70px] font-bold leading-[0.98] tracking-[-2.8px] mb-7">

                Learn today.
                <br />

                Build your
                <br />

                <span className="text-[#ff4d4f]">
                  future.
                </span>

              </h1>

              {/* Description */}
              <p className="text-[19px] leading-[1.65] text-[#4d5968] max-w-[520px] mb-9">
                Access courses, develop new skills, track your
                learning progress, and take your career to the next
                level.
              </p>

              {/* Benefits */}
              <div className="space-y-5">

                {/* Benefit 1 */}
                <div className="flex items-center gap-4">

                  <div className="w-[45px] h-[45px] rounded-[12px] bg-[#e8e5df] flex items-center justify-center shrink-0">
                    <BookOpen
                      size={21}
                      strokeWidth={1.8}
                    />
                  </div>

                  <div>
                    <p className="font-bold text-[16px] mb-0.5">
                      Thousands of courses
                    </p>

                    <p className="text-[15px] text-[#526070]">
                      Learn technology, business, design and more.
                    </p>
                  </div>

                </div>

                {/* Benefit 2 */}
                <div className="flex items-center gap-4">

                  <div className="w-[45px] h-[45px] rounded-[12px] bg-[#e8e5df] flex items-center justify-center shrink-0">
                    <Users
                      size={21}
                      strokeWidth={1.8}
                    />
                  </div>

                  <div>
                    <p className="font-bold text-[16px] mb-0.5">
                      Learn from experts
                    </p>

                    <p className="text-[15px] text-[#526070]">
                      Get practical knowledge from experienced instructors.
                    </p>
                  </div>

                </div>

                {/* Benefit 3 */}
                <div className="flex items-center gap-4">

                  <div className="w-[45px] h-[45px] rounded-[12px] bg-[#e8e5df] flex items-center justify-center shrink-0">
                    <ShieldCheck
                      size={21}
                      strokeWidth={1.8}
                    />
                  </div>

                  <div>
                    <p className="font-bold text-[16px] mb-0.5">
                      Secure learning
                    </p>

                    <p className="text-[15px] text-[#526070]">
                      Your account and learning data are protected.
                    </p>
                  </div>

                </div>

              </div>

            </div>
          </section>

          {/* =================================================
              SIGN UP CARD
          ================================================== */}
          <section className="w-full max-w-[480px] mx-auto">

            <div className="bg-[#f8f7f4] border border-[#777] rounded-[16px] shadow-[0_3px_10px_rgba(0,0,0,0.10)] overflow-hidden">

              {/* Card Header */}
              <div className="px-10 pt-9 pb-7">

                <h2 className="text-[34px] font-bold tracking-[-1px] mb-2">
                  Create your account
                </h2>

                <p className="text-[16px] text-[#667085]">
                  Start learning something new today.
                </p>

              </div>

              {/* Form */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="px-10 pb-9 space-y-5"
              >

                {/* FULL NAME */}
                <div>

                  <label
                    htmlFor="full_name"
                    className="block text-[14px] font-bold mb-2"
                  >
                    Full name
                  </label>

                  <input
                    id="full_name"
                    name="full_name"
                    type="text"
                    autoComplete="name"
                    value={formData.full_name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full h-[52px] px-4 rounded-[9px] border bg-white outline-none text-[15px] transition
                      ${
                        errors.full_name
                          ? 'border-red-500'
                          : 'border-[#777] focus:border-[#ff4d4f] focus:ring-1 focus:ring-[#ff4d4f]'
                      }`}
                  />

                  {errors.full_name && (
                    <p className="mt-1.5 text-xs text-red-600">
                      {errors.full_name}
                    </p>
                  )}

                </div>

                {/* EMAIL */}
                <div>

                  <label
                    htmlFor="email"
                    className="block text-[14px] font-bold mb-2"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={`w-full h-[52px] px-4 rounded-[9px] border bg-white outline-none text-[15px] transition
                      ${
                        errors.email
                          ? 'border-red-500'
                          : 'border-[#777] focus:border-[#ff4d4f] focus:ring-1 focus:ring-[#ff4d4f]'
                      }`}
                  />

                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}

                </div>

                {/* PASSWORD */}
                <div>

                  <label
                    htmlFor="password"
                    className="block text-[14px] font-bold mb-2"
                  >
                    Password
                  </label>

                  <div className="relative">

                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Create a password"
                      className={`w-full h-[52px] px-4 pr-12 rounded-[9px] border bg-white outline-none text-[15px] transition
                        ${
                          errors.password
                            ? 'border-red-500'
                            : 'border-[#777] focus:border-[#ff4d4f] focus:ring-1 focus:ring-[#ff4d4f]'
                        }`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword((value) => !value)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#777] hover:text-[#222]"
                      aria-label={
                        showPassword
                          ? 'Hide password'
                          : 'Show password'
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>

                  </div>

                  <p className="mt-1.5 text-xs text-[#667085]">
                    Use at least 8 characters.
                  </p>

                  {errors.password && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.password}
                    </p>
                  )}

                </div>

                {/* CONFIRM PASSWORD */}
                <div>

                  <label
                    htmlFor="confirm_password"
                    className="block text-[14px] font-bold mb-2"
                  >
                    Confirm password
                  </label>

                  <div className="relative">

                    <input
                      id="confirm_password"
                      name="confirm_password"
                      type={showConfirm ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={formData.confirm_password}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                      className={`w-full h-[52px] px-4 pr-12 rounded-[9px] border bg-white outline-none text-[15px] transition
                        ${
                          errors.confirm_password
                            ? 'border-red-500'
                            : 'border-[#777] focus:border-[#ff4d4f] focus:ring-1 focus:ring-[#ff4d4f]'
                        }`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirm((value) => !value)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#777] hover:text-[#222]"
                      aria-label={
                        showConfirm
                          ? 'Hide password'
                          : 'Show password'
                      }
                    >
                      {showConfirm ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>

                  </div>

                  {errors.confirm_password && (
                    <p className="mt-1.5 text-xs text-red-600">
                      {errors.confirm_password}
                    </p>
                  )}

                </div>

                {/* TERMS */}
                <div>

                  <label className="flex items-start gap-3 cursor-pointer">

                    <input
                      type="checkbox"
                      name="agreed_to_terms"
                      checked={formData.agreed_to_terms}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 accent-[#ff4d4f] cursor-pointer"
                    />

                    <span className="text-[13px] leading-5 text-[#596575]">
                      I agree to the{' '}
                      <button
                        type="button"
                        className="font-bold text-[#ff4d4f] hover:underline"
                      >
                        User Agreement
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        className="font-bold text-[#ff4d4f] hover:underline"
                      >
                        Privacy Policy
                      </button>
                    </span>

                  </label>

                  {errors.agreed_to_terms && (
                    <p className="mt-1.5 text-xs text-red-600">
                      {errors.agreed_to_terms}
                    </p>
                  )}

                </div>

                {/* CREATE ACCOUNT BUTTON */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-[52px] rounded-[8px] bg-[#2d2d2d] hover:bg-[#1c1c1c] text-white font-bold text-[15px] flex items-center justify-center gap-2 transition disabled:opacity-60 disabled:cursor-not-allowed"
                >

                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Create account
                      <ArrowRight size={18} />
                    </>
                  )}

                </button>

              </form>

              {/* LOGIN AREA */}
              <div className="border-t border-[#777] px-10 py-6 text-center">

                <p className="text-[14px] text-[#667085] mb-3">
                  Already have an account?
                </p>

                <Link
                  to="/login"
                  className="w-full h-[48px] border border-[#777] rounded-[8px] bg-white flex items-center justify-center font-bold text-[15px] hover:bg-[#f3f3f3] transition"
                >
                  Log in
                </Link>

              </div>

            </div>

            {/* Legal text */}
            <p className="text-[12px] text-[#667085] text-center mt-5">
              By creating an account, you agree to our Terms of Use
              and Privacy Policy.
            </p>

          </section>

        </div>

      </main>

      {/* =====================================================
          FOOTER
      ====================================================== */}
      <footer className="border-t border-[#ddd] bg-white py-5 px-6">

        <div className="max-w-[1140px] mx-auto flex flex-col md:flex-row items-center justify-between gap-3">

          <p className="text-xs text-[#777]">
            © 2026 LearnHub. All rights reserved.
          </p>

          <div className="flex gap-6 text-xs text-[#777]">

            <button className="hover:text-[#ff4d4f] transition">
              Terms
            </button>

            <button className="hover:text-[#ff4d4f] transition">
              Privacy
            </button>

            <button className="hover:text-[#ff4d4f] transition">
              Help
            </button>

          </div>

        </div>

      </footer>

    </div>
  );
};

export default SignUpPage;