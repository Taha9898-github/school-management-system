import { prisma } from '@/lib/db';
import { Users, GraduationCap, BookOpen } from 'lucide-react';

export default async function AdminDashboardPage() {
  const [totalTeachers, totalStudents, totalClasses] = await Promise.all([
    prisma.user.count({ where: { role: 'TEACHER' } }),
    prisma.user.count({ where: { role: 'STUDENT' } }),
    prisma.class.count(),
  ]);

  const stats = [
    { title: 'کل معلمان', value: totalTeachers, icon: Users, color: 'bg-blue-500' },
    { title: 'کل دانش‌آموزان', value: totalStudents, icon: GraduationCap, color: 'bg-green-500' },
    { title: 'کل کلاس‌ها', value: totalClasses, icon: BookOpen, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">خلاصه وضعیت سیستم</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center space-x-reverse space-x-4">
              <div className={`p-4 rounded-xl text-white ${stat.color}`}>
                <Icon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mt-8">
        <h3 className="text-lg font-bold text-gray-900 mb-4">عملیات سریع</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a href="/admin/users" className="flex items-center justify-center py-3 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium rounded-lg border border-gray-200 transition-colors">
            مدیریت کاربران
          </a>
          <a href="/admin/classes" className="flex items-center justify-center py-3 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium rounded-lg border border-gray-200 transition-colors">
            مدیریت کلاس‌ها
          </a>
        </div>
      </div>
    </div>
  );
}
