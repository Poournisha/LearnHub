import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import {
  Search,
  Bell,
  Heart,
  ShoppingCart,
  ChevronDown,
  Star,
  Clock,
  BookOpen,
  PlayCircle,
  Menu,
  X,
  LogOut,
  User,
  Code2,
  Database,
  BrainCircuit,
  Palette,
  BriefcaseBusiness,
  BarChart3,
  CheckCircle2,
} from 'lucide-react';

interface Course {
  id: number;
  title: string;
  instructor: string;
  category: string;
  rating: number;
  reviews: string;
  students: string;
  price: number;
  oldPrice: number;
  duration: string;
  lessons: number;
  image: string;
  badge?: string;
}

interface LearningCourse {
  id: number;
  title: string;
  instructor: string;
  progress: number;
  lessonsCompleted: number;
  totalLessons: number;
  image: string;
}

const COURSES: Course[] = [
  {
    id: 1,
    title: 'The Complete JavaScript Course',
    instructor: 'Jonas Schmedtmann',
    category: 'Development',
    rating: 4.8,
    reviews: '12,450',
    students: '85K',
    price: 599,
    oldPrice: 2999,
    duration: '28.5 hours',
    lessons: 184,
    image:
      'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=900&q=80',
    badge: 'Bestseller',
  },
  {
    id: 2,
    title: 'Python for Data Science and AI',
    instructor: 'Jose Portilla',
    category: 'Data Science',
    rating: 4.7,
    reviews: '8,920',
    students: '62K',
    price: 499,
    oldPrice: 2499,
    duration: '24 hours',
    lessons: 156,
    image:
      'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=900&q=80',
    badge: 'Popular',
  },
  {
    id: 3,
    title: 'Artificial Intelligence & Machine Learning',
    instructor: 'Krish Naik',
    category: 'AI & ML',
    rating: 4.9,
    reviews: '6,740',
    students: '48K',
    price: 699,
    oldPrice: 3499,
    duration: '31 hours',
    lessons: 210,
    image:
      'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=900&q=80',
    badge: 'Bestseller',
  },
  {
    id: 4,
    title: 'SQL Bootcamp: Learn SQL from Scratch',
    instructor: 'Mosh Hamedani',
    category: 'Database',
    rating: 4.8,
    reviews: '5,280',
    students: '39K',
    price: 399,
    oldPrice: 1999,
    duration: '16 hours',
    lessons: 112,
    image:
      'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=900&q=80',
    badge: 'Highest Rated',
  },
  {
    id: 5,
    title: 'UI/UX Design Masterclass',
    instructor: 'Daniel Walter Scott',
    category: 'Design',
    rating: 4.7,
    reviews: '4,120',
    students: '31K',
    price: 549,
    oldPrice: 2299,
    duration: '18 hours',
    lessons: 98,
    image:
      'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=80',
    badge: 'Popular',
  },
  {
    id: 6,
    title: 'Business Analytics with Excel',
    instructor: '365 Careers',
    category: 'Business',
    rating: 4.6,
    reviews: '3,860',
    students: '27K',
    price: 449,
    oldPrice: 1999,
    duration: '14 hours',
    lessons: 86,
    image:
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80',
  },
];

const LEARNING_COURSES: LearningCourse[] = [
  {
    id: 1,
    title: 'React.js for Beginners',
    instructor: 'Maximilian Schwarzmüller',
    progress: 65,
    lessonsCompleted: 26,
    totalLessons: 40,
    image:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    title: 'Java Programming Masterclass',
    instructor: 'Tim Buchalka',
    progress: 42,
    lessonsCompleted: 34,
    totalLessons: 80,
    image:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    title: 'Data Structures & Algorithms',
    instructor: 'Abdul Bari',
    progress: 28,
    lessonsCompleted: 18,
    totalLessons: 64,
    image:
      'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=900&q=80',
  },
];

const CATEGORIES = [
  {
    name: 'Development',
    icon: Code2,
    courses: '12,400+ courses',
  },
  {
    name: 'Data Science',
    icon: BarChart3,
    courses: '5,200+ courses',
  },
  {
    name: 'AI & ML',
    icon: BrainCircuit,
    courses: '4,800+ courses',
  },
  {
    name: 'Database',
    icon: Database,
    courses: '3,100+ courses',
  },
  {
    name: 'Design',
    icon: Palette,
    courses: '7,600+ courses',
  },
  {
    name: 'Business',
    icon: BriefcaseBusiness,
    courses: '9,300+ courses',
  },
];

const DashboardPage: React.FC = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const displayName = useMemo(() => {
    return (
      profile?.full_name ||
      user?.user_metadata?.full_name ||
      user?.email?.split('@')[0] ||
      'Learner'
    );
  }, [profile?.full_name, user?.email, user?.user_metadata?.full_name]);

  const firstName = displayName.split(' ')[0];

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();

    return COURSES.filter((course) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        course.category.toLowerCase() === selectedCategory.toLowerCase();

      const matchesSearch =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.instructor.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const handleLogout = async () => {
    await signOut();
    toast.success('You have been signed out.');
    navigate('/login', { replace: true });
  };

  const handleCourseClick = (course: Course) => {
    toast.info(`${course.title} selected. Course page coming soon.`);
  };

  const handleContinueLearning = (course: LearningCourse) => {
    toast.info(`Continue learning: ${course.title}`);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* =========================================================
          NAVBAR
      ========================================================== */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-5 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="shrink-0 text-2xl font-black tracking-tight text-slate-900"
          >
            Learn<span className="text-violet-600">Hub</span>
          </button>

          {/* Categories */}
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('categories')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="hidden items-center gap-1 text-sm font-medium text-slate-700 transition hover:text-violet-600 lg:flex"
          >
            Categories
            <ChevronDown className="h-4 w-4" />
          </button>

          {/* Search */}
          <div className="hidden max-w-2xl flex-1 md:block">
            <div className="flex h-11 items-center rounded-full border border-slate-400 bg-slate-50 px-4 transition focus-within:border-violet-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-violet-100">
              <Search className="mr-3 h-5 w-5 shrink-0 text-slate-500" />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search for anything"
                className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="ml-auto hidden items-center gap-4 lg:flex">
            <button
              type="button"
              className="text-sm font-medium text-slate-700 hover:text-violet-600"
              onClick={() =>
                document
                  .getElementById('courses')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Teach on LearnHub
            </button>

            <button
              type="button"
              className="relative p-2 text-slate-700 hover:text-violet-600"
              aria-label="Wishlist"
              onClick={() => toast.info('Your wishlist is empty.')}
            >
              <Heart className="h-5 w-5" />
            </button>

            <button
              type="button"
              className="relative p-2 text-slate-700 hover:text-violet-600"
              aria-label="Shopping cart"
              onClick={() => toast.info('Your cart is empty.')}
            >
              <ShoppingCart className="h-5 w-5" />
            </button>

            <button
              type="button"
              className="relative p-2 text-slate-700 hover:text-violet-600"
              aria-label="Notifications"
              onClick={() => toast.info('No new notifications.')}
            >
              <Bell className="h-5 w-5" />
            </button>

            {/* User menu */}
            <div className="group relative">
              <button
                type="button"
                className="flex items-center gap-2 rounded-full border border-slate-200 p-1 pr-3 hover:border-violet-300"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">
                  {displayName.charAt(0).toUpperCase()}
                </div>

                <span className="max-w-[120px] truncate text-sm font-semibold">
                  {firstName}
                </span>

                <ChevronDown className="h-4 w-4 text-slate-500" />
              </button>

              <div className="invisible absolute right-0 top-12 w-72 translate-y-2 rounded-xl border border-slate-200 bg-white p-3 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <div className="mb-3 border-b border-slate-100 px-3 pb-3">
                  <p className="font-bold text-slate-900">{displayName}</p>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    {user?.email}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    toast.info('Profile settings coming soon.')
                  }
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-slate-50"
                >
                  <User className="h-4 w-4" />
                  Profile
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </div>
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((value) => !value)}
            className="ml-auto rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="mb-4 flex items-center rounded-lg border border-slate-300 bg-slate-50 px-3 py-2">
              <Search className="mr-2 h-5 w-5 text-slate-500" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search for courses"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <div className="space-y-1">
              <button
                type="button"
                className="w-full rounded-lg px-3 py-3 text-left text-sm font-medium hover:bg-slate-50"
                onClick={() => {
                  setMobileMenuOpen(false);
                  document
                    .getElementById('categories')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Categories
              </button>

              <button
                type="button"
                className="w-full rounded-lg px-3 py-3 text-left text-sm font-medium hover:bg-slate-50"
                onClick={() => toast.info('Your wishlist is empty.')}
              >
                Wishlist
              </button>

              <button
                type="button"
                className="w-full rounded-lg px-3 py-3 text-left text-sm font-medium hover:bg-slate-50"
                onClick={() => toast.info('Your cart is empty.')}
              >
                Shopping Cart
              </button>

              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium hover:bg-slate-50"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>
        )}
      </header>

      {/* =========================================================
          HERO
      ========================================================== */}
      <section className="bg-slate-950">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-200">
                <CheckCircle2 className="h-4 w-4" />
                Your learning journey starts here
              </div>

              <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Welcome back,{' '}
                <span className="text-violet-400">{firstName}</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                Learn new skills, build real projects, and move closer to your
                career goals. Pick up where you left off or discover something
                completely new.
              </p>

              {/* Hero search */}
              <div className="mt-8 flex max-w-2xl overflow-hidden rounded-xl bg-white p-1.5 shadow-2xl">
                <div className="flex flex-1 items-center px-3">
                  <Search className="mr-3 h-5 w-5 text-slate-500" />

                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="What do you want to learn?"
                    className="w-full bg-transparent py-3 text-sm text-slate-900 outline-none placeholder:text-slate-500"
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('courses')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="rounded-lg bg-violet-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-violet-700"
                >
                  Search
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-5 text-sm text-slate-300">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-violet-400" />
                  Expert instructors
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-violet-400" />
                  Learn at your pace
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-violet-400" />
                  Lifetime access
                </span>
              </div>
            </div>

            {/* Hero visual */}
            <div className="hidden lg:block">
              <div className="relative mx-auto max-w-md">
                <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-violet-500/20 blur-2xl" />
                <div className="absolute -bottom-5 -left-5 h-40 w-40 rounded-full bg-blue-500/20 blur-2xl" />

                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/10 p-3 shadow-2xl backdrop-blur">
                  <img
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80"
                    alt="Students learning together"
                    className="h-[330px] w-full rounded-xl object-cover"
                  />

                  <div className="absolute bottom-7 left-7 right-7 rounded-xl border border-white/20 bg-white/95 p-4 shadow-xl">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-violet-100 p-3">
                        <BookOpen className="h-6 w-6 text-violet-600" />
                      </div>

                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          Your learning
                        </p>
                        <p className="font-bold text-slate-900">
                          Keep your momentum going
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          STATS
      ========================================================== */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-x divide-slate-200 md:grid-cols-4">
          <div className="px-4 py-6 text-center">
            <p className="text-2xl font-black text-slate-900">70K+</p>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Courses available
            </p>
          </div>

          <div className="px-4 py-6 text-center">
            <p className="text-2xl font-black text-slate-900">20K+</p>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Expert instructors
            </p>
          </div>

          <div className="px-4 py-6 text-center">
            <p className="text-2xl font-black text-slate-900">12M+</p>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Learners worldwide
            </p>
          </div>

          <div className="px-4 py-6 text-center">
            <p className="text-2xl font-black text-slate-900">4.7/5</p>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Average course rating
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          MAIN CONTENT
      ========================================================== */}
      <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        {/* =======================================================
            CONTINUE LEARNING
        ======================================================== */}
        <section className="mb-14">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-violet-600">
                Pick up where you left off
              </p>

              <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                Continue Learning
              </h2>
            </div>

            <button
              type="button"
              onClick={() => toast.info('My Learning page coming soon.')}
              className="text-sm font-bold text-violet-600 hover:text-violet-800"
            >
              My Learning →
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {LEARNING_COURSES.map((course) => (
              <button
                type="button"
                key={course.id}
                onClick={() => handleContinueLearning(course)}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                  <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-800">
                    <PlayCircle className="h-4 w-4 text-violet-600" />
                    Continue
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="line-clamp-2 font-bold text-slate-900">
                    {course.title}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {course.instructor}
                  </p>

                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-600">
                        {course.lessonsCompleted}/{course.totalLessons} lessons
                      </span>

                      <span className="font-bold text-violet-600">
                        {course.progress}%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-violet-600 transition-all"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* =======================================================
            CATEGORIES
        ======================================================== */}
        <section id="categories" className="mb-14 scroll-mt-24">
          <div className="mb-6">
            <p className="text-sm font-bold uppercase tracking-wide text-violet-600">
              Find your path
            </p>

            <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              Explore top categories
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              const isSelected =
                selectedCategory === category.name;

              return (
                <button
                  type="button"
                  key={category.name}
                  onClick={() =>
                    setSelectedCategory(
                      isSelected ? 'All' : category.name,
                    )
                  }
                  className={`group rounded-xl border p-5 text-left transition ${
                    isSelected
                      ? 'border-violet-600 bg-violet-50 shadow-sm'
                      : 'border-slate-200 bg-white hover:-translate-y-1 hover:border-violet-300 hover:shadow-md'
                  }`}
                >
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-lg transition ${
                      isSelected
                        ? 'bg-violet-600 text-white'
                        : 'bg-slate-100 text-slate-700 group-hover:bg-violet-100 group-hover:text-violet-600'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="text-sm font-bold text-slate-900">
                    {category.name}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {category.courses}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* =======================================================
            FEATURED COURSES
        ======================================================== */}
        <section id="courses" className="mb-14 scroll-mt-24">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-violet-600">
                Learn from the best
              </p>

              <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                {selectedCategory === 'All'
                  ? 'Featured Courses'
                  : `${selectedCategory} Courses`}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Hand-picked courses to help you build valuable skills.
              </p>
            </div>

            {selectedCategory !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="text-sm font-bold text-violet-600 hover:text-violet-800"
              >
                Show all courses
              </button>
            )}
          </div>

          {filteredCourses.length > 0 ? (
            <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredCourses.map((course) => (
                <article
                  key={course.id}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Course image */}
                  <button
                    type="button"
                    onClick={() => handleCourseClick(course)}
                    className="relative block h-44 w-full overflow-hidden text-left"
                  >
                    <img
                      src={course.image}
                      alt={course.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    {course.badge && (
                      <span className="absolute left-3 top-3 rounded bg-emerald-100 px-2.5 py-1 text-[11px] font-extrabold text-emerald-800">
                        {course.badge}
                      </span>
                    )}

                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/20">
                      <div className="scale-75 rounded-full bg-white p-3 opacity-0 shadow-xl transition group-hover:scale-100 group-hover:opacity-100">
                        <PlayCircle className="h-6 w-6 text-violet-600" />
                      </div>
                    </div>
                  </button>

                  {/* Course details */}
                  <div className="p-4">
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-violet-600">
                      {course.category}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleCourseClick(course)}
                      className="line-clamp-2 text-left text-base font-bold leading-5 text-slate-900 hover:text-violet-600"
                    >
                      {course.title}
                    </button>

                    <p className="mt-2 truncate text-xs text-slate-500">
                      {course.instructor}
                    </p>

                    {/* Rating */}
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-sm font-black text-amber-600">
                        {course.rating}
                      </span>

                      <div className="flex items-center">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star
                            key={index}
                            className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>

                      <span className="text-xs text-slate-500">
                        ({course.reviews})
                      </span>
                    </div>

                    {/* Students */}
                    <p className="mt-2 text-xs text-slate-500">
                      {course.students} students
                    </p>

                    {/* Course meta */}
                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {course.duration}
                      </span>

                      <span className="flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5" />
                        {course.lessons} lessons
                      </span>
                    </div>

                    {/* Price */}
                    <div className="mt-4 flex items-center gap-2">
                      <span className="text-xl font-black text-slate-900">
                        ₹{course.price}
                      </span>

                      <span className="text-sm text-slate-400 line-through">
                        ₹{course.oldPrice}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCourseClick(course)}
                      className="mt-4 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-violet-600"
                    >
                      View Course
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
              <Search className="mx-auto h-10 w-10 text-slate-400" />

              <h3 className="mt-4 font-bold text-slate-900">
                No courses found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try another search term or category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('All');
                }}
                className="mt-5 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-violet-700"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        {/* =======================================================
            LEARNING GOAL BANNER
        ======================================================== */}
        <section className="overflow-hidden rounded-2xl bg-violet-600">
          <div className="grid items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1fr_auto] lg:px-14">
            <div>
              <h2 className="text-2xl font-black text-white sm:text-3xl">
                Keep building your skills, {firstName}.
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-violet-100 sm:text-base">
                Consistency beats intensity. Spend a little time learning
                every day and turn your knowledge into real-world skills.
              </p>

              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('courses')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="mt-6 rounded-lg bg-white px-5 py-3 text-sm font-bold text-violet-700 transition hover:bg-violet-50"
              >
                Explore courses
              </button>
            </div>

            <div className="hidden rounded-2xl bg-white/10 p-6 text-center sm:block">
              <p className="text-4xl font-black text-white">7</p>
              <p className="mt-1 text-sm font-medium text-violet-100">
                day learning streak
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          FOOTER
      ========================================================== */}
      <footer className="border-t border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row">
            <div>
              <p className="text-2xl font-black">
                Learn<span className="text-violet-400">Hub</span>
              </p>

              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
                A modern learning platform designed to help you learn skills
                that matter.
              </p>
            </div>

            <div className="max-w-md">
              <p className="text-sm font-bold text-slate-200">
                Signed in as
              </p>

              <p className="mt-2 text-sm text-slate-400">
                {displayName}
              </p>

              <p className="mt-1 break-all text-xs text-slate-500">
                {user?.email}
              </p>

              <button
                type="button"
                onClick={handleLogout}
                className="mt-4 flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-red-400 hover:text-red-400"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-6 text-xs text-slate-500">
            © {new Date().getFullYear()} LearnHub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DashboardPage;