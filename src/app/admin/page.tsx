import { prisma } from '@/lib/db';
import { Users, GraduationCap, BookOpen, ChevronLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { DashboardCharts } from './DashboardCharts';
import Link from 'next/link';

export default async function AdminDashboardPage() {
  const [totalTeachers, totalStudents, totalClasses] = await Promise.all([
    prisma.user.count({ where: { role: 'TEACHER' } }),
    prisma.user.count({ where: { role: 'STUDENT' } }),
    prisma.class.count(),
  ]);

  const stats = [
    { 
      title: 'کل معلمان', 
      value: totalTeachers, 
      icon: Users, 
      gradient: 'from-indigo-600 to-indigo-500',
      text: 'کادر آموزشی فعال' 
    },
    { 
      title: 'کل دانش‌آموزان', 
      value: totalStudents, 
      icon: GraduationCap, 
      gradient: 'from-sky-600 to-sky-500',
      text: 'دانش‌آموزان در حال تحصیل' 
    },
    { 
      title: 'کل کلاس‌ها', 
      value: totalClasses, 
      icon: BookOpen, 
      gradient: 'from-violet-600 to-violet-500',
      text: 'کلاس‌های فعال مدرسه' 
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">میز کار مدیریت دانا</h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">خلاصه وضعیت سیستم و میانبرهای دسترسی سریع</p>
      </div>
      
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="border-none relative overflow-hidden group">
              <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900 pointer-events-none -z-10" />
              <CardContent className="p-6 flex items-center justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">{stat.title}</span>
                  <p className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">{stat.value}</p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">{stat.text}</p>
                </div>
                <div className={`p-4 rounded-2xl bg-gradient-to-tr ${stat.gradient} text-white shadow-premium transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recharts Analytics Widgets */}
      <DashboardCharts teacherCount={totalTeachers} studentCount={totalStudents} />

      {/* Quick Action Shortcuts */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4">عملیات و دسترسی‌های سریع</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link 
              href="/admin/users" 
              className="flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900/50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300 font-semibold rounded-2xl border border-slate-200/50 dark:border-slate-800/50 transition-all duration-200 group text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500">
                  <Users className="w-4 h-4" />
                </div>
                <span>مدیریت و ثبت نام کاربران جدید</span>
              </div>
              <ChevronLeft className="w-4 h-4 text-slate-400 group-hover:translate-x-[-4px] transition-transform" />
            </Link>

            <Link 
              href="/admin/classes" 
              className="flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900/50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300 font-semibold rounded-2xl border border-slate-200/50 dark:border-slate-800/50 transition-all duration-200 group text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-violet-500/10 text-violet-500">
                  <BookOpen className="w-4 h-4" />
                </div>
                <span>مدیریت و تخصیص کلاس‌های مدرسه</span>
              </div>
              <ChevronLeft className="w-4 h-4 text-slate-400 group-hover:translate-x-[-4px] transition-transform" />
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
