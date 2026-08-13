import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import {
  Eye,
  EyeOff,
  LogIn,
  BookOpen,
  Search,
  ShieldCheck,
  PlayCircle,
  Users,
} from 'lucide-react';

interface FormData {
  email: string;
  password: string;
}

interface FormErrors {
  email?: string;
  password?: string;
}

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!data.password) {
    errors.password = 'Password is required';
  }

  return errors;
}

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { signInWithEmail } = useAuth();

  const from =
    (location.state as { from?: string })?.from || '/dashboard';

  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    try {
      const { error } = await signInWithEmail(
        formData.email.trim(),
        formData.password,
      );

      if (error) {
        const message = error.message.toLowerCase();

        if (
          message.includes('invalid') ||
          message.includes('credentials') ||
          message.includes('password')
        ) {
          setErrors({
            password: 'Invalid email or password',
          });
        } else if (message.includes('email')) {
          setErrors({
            email: 'Invalid email or password',
          });
        } else {
          toast.error(
            error.message || 'Login failed. Please try again.',
          );
        }

        return;
      }

      toast.success('Welcome back!');

      navigate(from, {
        replace: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* =====================================================
          NAVBAR
      ====================================================== */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="h-16 flex items-center gap-4">

            {/* Logo */}
            <Link
              to="/login"
              className="flex items-center gap-2 shrink-0"
            >
              <div className="w-9 h-9 bg-foreground text-background flex items-center justify-center rounded-sm">
                <BookOpen className="w-5 h-5" />
              </div>

              <span className="text-xl font-bold tracking-tight">
                LearnHub
              </span>
            </Link>

            {/* Categories */}
            <button
              type="button"
              className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              Categories
            </button>

            {/* Search */}
            <div className="hidden md:flex flex-1 max-w-2xl">
              <div className="w-full h-11 rounded-full border border-border bg-background flex items-center px-4 gap-3">
                <Search className="w-5 h-5 text-muted-foreground shrink-0" />

                <input
                  type="text"
                  placeholder="Search for anything"
                  className="w-full bg-transparent outline-none text-sm"
                />
              </div>
            </div>

            {/* Navbar links */}
            <div className="ml-auto hidden lg:flex items-center gap-5 text-sm font-medium">
              <Link
                to="/signup"
                className="hover:text-accent transition-colors"
              >
                Teach on LearnHub
              </Link>

              <Link
                to="/signup"
                className="hover:text-accent transition-colors"
              >
                Explore
              </Link>
            </div>

            {/* Signup */}
            <Link
              to="/signup"
              className="hidden sm:inline-flex items-center justify-center h-10 px-4 border border-foreground text-sm font-semibold hover:bg-secondary transition-colors"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* =====================================================
          MAIN
      ====================================================== */}
      <main>
        <section className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12">

          <div className="w-full max-w-[1100px] grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* =================================================
                LEFT SIDE - HERO
            ================================================== */}
            <div className="hidden lg:block">

              <div className="max-w-lg">

                <div className="inline-flex items-center gap-2 px-3 py-2 bg-secondary border border-border rounded-full text-sm font-semibold mb-6">
                  <PlayCircle className="w-4 h-4" />
                  Learn without limits
                </div>

                <h1 className="text-5xl xl:text-6xl font-bold leading-[1.05] tracking-tight mb-6">
                  Learn today.
                  <br />
                  Build your
                  <br />
                  <span className="text-accent">
                    future.
                  </span>
                </h1>

                <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
                  Access courses, develop new skills, track your
                  learning progress, and take your career to the
                  next level.
                </p>

                {/* Feature list */}
                <div className="space-y-5">

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center shrink-0">
                      <BookOpen className="w-5 h-5" />
                    </div>

                    <div>
                      <h3 className="font-bold">
                        Thousands of courses
                      </h3>

                      <p className="text-sm text-muted-foreground mt-1">
                        Learn technology, business, design and more.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5" />
                    </div>

                    <div>
                      <h3 className="font-bold">
                        Learn from experts
                      </h3>

                      <p className="text-sm text-muted-foreground mt-1">
                        Get practical knowledge from experienced instructors.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>

                    <div>
                      <h3 className="font-bold">
                        Secure learning
                      </h3>

                      <p className="text-sm text-muted-foreground mt-1">
                        Your account and learning data are protected.
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* =================================================
                RIGHT SIDE - LOGIN CARD
            ================================================== */}
            <div className="w-full max-w-md mx-auto">

              <div className="bg-card border border-border shadow-lg rounded-lg overflow-hidden">

                {/* Card Header */}
                <div className="px-7 sm:px-9 pt-8 pb-6">

                  <h2 className="text-3xl font-bold tracking-tight">
                    Welcome back
                  </h2>

                  <p className="text-sm text-muted-foreground mt-2">
                    Sign in to continue learning.
                  </p>

                </div>

                {/* Login Form */}
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="px-7 sm:px-9 pb-8 space-y-5"
                >

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-bold mb-2"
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
                      className={`w-full h-12 px-4 rounded-md border bg-background text-sm outline-none transition-all
                        ${
                          errors.email
                            ? 'border-accent focus:ring-2 focus:ring-accent/20'
                            : 'border-border focus:border-foreground focus:ring-2 focus:ring-foreground/10'
                        }`}
                    />

                    {errors.email && (
                      <p className="mt-2 text-sm text-accent font-medium">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <div className="flex items-center justify-between mb-2">

                      <label
                        htmlFor="password"
                        className="block text-sm font-bold"
                      >
                        Password
                      </label>

                      <button
                        type="button"
                        className="text-sm font-semibold text-accent hover:underline"
                        onClick={() =>
                          toast.info(
                            'Password reset can be added through Supabase Auth.',
                          )
                        }
                      >
                        Forgot password?
                      </button>

                    </div>

                    <div className="relative">

                      <input
                        id="password"
                        name="password"
                        type={
                          showPassword
                            ? 'text'
                            : 'password'
                        }
                        autoComplete="current-password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        className={`w-full h-12 px-4 pr-12 rounded-md border bg-background text-sm outline-none transition-all
                          ${
                            errors.password
                              ? 'border-accent focus:ring-2 focus:ring-accent/20'
                              : 'border-border focus:border-foreground focus:ring-2 focus:ring-foreground/10'
                          }`}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword((value) => !value)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        aria-label={
                          showPassword
                            ? 'Hide password'
                            : 'Show password'
                        }
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>

                    </div>

                    {errors.password && (
                      <p className="mt-2 text-sm text-accent font-medium">
                        {errors.password}
                      </p>
                    )}
                  </div>

                  {/* Sign In */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-12 bg-foreground text-background rounded-md font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin" />
                        Signing in...
                      </>
                    ) : (
                      <>
                        <LogIn className="w-5 h-5" />
                        Sign In
                      </>
                    )}
                  </button>

                </form>

                {/* Bottom */}
                <div className="border-t border-border px-7 sm:px-9 py-6 bg-secondary/40">

                  <p className="text-center text-sm text-muted-foreground">
                    Don't have an account?
                  </p>

                  <Link
                    to="/signup"
                    className="mt-3 w-full h-11 border border-foreground bg-background rounded-md flex items-center justify-center font-bold text-sm hover:bg-secondary transition-colors"
                  >
                    Create an account
                  </Link>

                </div>

              </div>

              {/* Security text */}
              <p className="text-center text-xs text-muted-foreground mt-5 px-4">
                By signing in, you agree to our Terms of Use and
                Privacy Policy.
              </p>

            </div>

          </div>
        </section>
      </main>

      {/* =====================================================
          FOOTER
      ====================================================== */}
      <footer className="border-t border-border bg-foreground text-background">

        <div className="max-w-[1400px] mx-auto px-6 py-8">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              <span className="font-bold">
                LearnHub
              </span>
            </div>

            <p className="text-xs opacity-70">
              © 2026 LearnHub. Learn something new every day.
            </p>

          </div>

        </div>

      </footer>

    </div>
  );
};

export default LoginPage;