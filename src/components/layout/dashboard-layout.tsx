'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  LogOut, 
  Menu, 
  X, 
  Bell, 
  Sun, 
  Moon, 
  ChevronDown, 
  User as UserIcon,
  GraduationCap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: 'ADMIN' | 'TEACHER' | 'STUDENT';
  userName?: string;
  userUsername?: string;
}

export function DashboardLayout({ children, role, userName = 'کاربر سیستم', userUsername }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);
  const [isProfileOpen, setIsProfileOpen] = React.useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    document.cookie = 'auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
    router.push('/login');
    router.refresh();
  };

  const adminNavItems: NavItem[] = [
    { name: 'داشبورد', href: '/admin', icon: LayoutDashboard },
    { name: 'کاربران', href: '/admin/users', icon: Users },
    { name: 'کلاس‌ها', href: '/admin/classes', icon: BookOpen },
  ];

  const teacherNavItems: NavItem[] = [
    { name: 'کلاس‌های من', href: '/teacher', icon: BookOpen },
  ];

  const studentNavItems: NavItem[] = [
    { name: 'داشبورد من', href: '/student', icon: LayoutDashboard },
  ];

  const navItems = role === 'ADMIN' ? adminNavItems : role === 'TEACHER' ? teacherNavItems : studentNavItems;

  const roleLabels = {
    ADMIN: 'مدیر سیستم',
    TEACHER: 'معلم',
    STUDENT: 'دانش‌آموز',
  };

  const getBreadcrumbs = () => {
    const segments = pathname.split('/').filter(Boolean);
    const breadcrumbMap: Record<string, string> = {
      admin: 'مدیریت',
      users: 'کاربران',
      classes: 'کلاس‌ها',
      teacher: 'پنل معلم',
      student: 'پنل دانش‌آموز',
    };

    return segments.map((seg, idx) => {
      const href = '/' + segments.slice(0, idx + 1).join('/');
      const label = breadcrumbMap[seg] || seg;
      const isLast = idx === segments.length - 1;

      return { label, href, isLast };
    });
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:shrink-0 bg-white dark:bg-slate-900 border-l border-slate-200/80 dark:border-slate-800/80 shadow-premium">
        <div className="h-16 flex items-center px-6 border-b border-slate-100 dark:border-slate-800/50 bg-gradient-to-r from-primary-600/5 to-secondary-600/5">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-primary-600 to-secondary-600 text-white shadow-premium">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="font-bold text-sm text-slate-800 dark:text-slate-200">سیستم دانا</span>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">مدیریت هوشمند مدرسه</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.href === '/admin' || item.href === '/teacher' || item.href === '/student'
              ? pathname === item.href
              : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 group text-sm ${
                  isActive
                    ? 'bg-gradient-to-r from-primary-500/10 to-secondary-500/10 text-primary-600 dark:text-primary-400 font-semibold'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <div className={`p-1.5 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-gradient-to-tr from-primary-600 to-secondary-600 text-white' 
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800/50">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3.5 w-full px-4 py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors text-sm font-medium"
          >
            <div className="p-1.5 rounded-lg bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400">
              <LogOut className="w-4 h-4" />
            </div>
            <span>خروج از سیستم</span>
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header / Navbar */}
        <header className="h-16 flex items-center justify-between px-6 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800/80 shrink-0 shadow-premium">
          {/* Right Side: Toggle Sidebar (Mobile) + Breadcrumbs */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Breadcrumb Navigation */}
            <nav className="hidden sm:flex items-center gap-2 text-xs font-medium text-slate-400 dark:text-slate-500">
              <Link href={role === 'ADMIN' ? '/admin' : role === 'TEACHER' ? '/teacher' : '/student'} className="hover:text-slate-600 dark:hover:text-slate-300">
                خانه
              </Link>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.href}>
                  <span className="text-[10px] scale-75">/</span>
                  {crumb.isLast ? (
                    <span className="text-slate-700 dark:text-slate-200 font-semibold">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link href={crumb.href} className="hover:text-slate-600 dark:hover:text-slate-300">
                      {crumb.label}
                    </Link>
                  )}
                </React.Fragment>
              ))}
            </nav>
          </div>

          {/* Left Side: Actions (Theme, Notifications, Profile Dropdown) */}
          <div className="flex items-center gap-3">
            {/* Theme Switcher */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2.5 rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800 transition-colors"
                title="تغییر تم"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}

            {/* Notification Icon */}
            <div className="relative">
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="p-2.5 rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800 transition-colors relative"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 left-1.5 w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 ring-2 ring-white dark:ring-slate-900" />
              </button>

              <AnimatePresence>
                {isNotificationsOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsNotificationsOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-premium-lg z-20 py-2 overflow-hidden"
                    >
                      <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800/50 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/30">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">اعلان‌ها</span>
                        <span className="text-[10px] text-primary-500 font-semibold cursor-pointer">علامت‌گذاری همه به عنوان خوانده شده</span>
                      </div>
                      <div className="px-4 py-6 text-center text-xs text-slate-400 dark:text-slate-500">
                        هیچ اعلان جدیدی وجود ندارد.
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Vertical Divider */}
            <span className="w-px h-6 bg-slate-200 dark:bg-slate-800" />

            {/* User Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-100/50 dark:border-slate-800/50 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary-600 to-secondary-600 text-white flex items-center justify-center font-bold text-sm shadow-premium">
                  {userName.charAt(0)}
                </div>
                <div className="hidden md:flex flex-col items-start text-right">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{userName}</span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">{roleLabels[role]}</span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-premium-lg z-20 py-2 overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800/50 bg-slate-50/30 dark:bg-slate-900/10">
                        <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">{userName}</span>
                        {userUsername && <span className="block text-[10px] text-slate-400 mt-0.5">@{userUsername}</span>}
                      </div>
                      <div className="p-1.5">
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors text-xs font-semibold"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>خروج از سیستم</span>
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8">
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="h-full"
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* Mobile Drawer Backdrop + Content */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="absolute inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-xs"
            />

            {/* Sidebar Drawer */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-64 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-premium-lg flex flex-col"
            >
              <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100 dark:border-slate-800/50 bg-gradient-to-r from-primary-600/5 to-secondary-600/5">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-gradient-to-tr from-primary-600 to-secondary-600 text-white shadow-premium">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-sm text-slate-800 dark:text-slate-200">سیستم دانا</span>
                </div>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.href === '/admin' || item.href === '/teacher' || item.href === '/student'
                    ? pathname === item.href
                    : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={`flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 group text-sm ${
                        isActive
                          ? 'bg-gradient-to-r from-primary-500/10 to-secondary-500/10 text-primary-600 dark:text-primary-400 font-semibold'
                          : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg transition-colors ${
                        isActive 
                          ? 'bg-gradient-to-tr from-primary-600 to-secondary-600 text-white' 
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="p-4 border-t border-slate-100 dark:border-slate-800/50">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3.5 w-full px-4 py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors text-sm font-medium"
                >
                  <div className="p-1.5 rounded-lg bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400">
                    <LogOut className="w-4 h-4" />
                  </div>
                  <span>خروج از سیستم</span>
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
