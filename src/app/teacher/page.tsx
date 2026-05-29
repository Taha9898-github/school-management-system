import { prisma } from '@/lib/db';
import { headers } from 'next/headers';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, Users, ChevronLeft } from 'lucide-react';

export default async function TeacherDashboardPage() {
  const headersList = await headers();
  const userId = headersList.get('x-user-id');

  if (!userId) {
    return (
      <div className="text-center py-12 text-sm text-red-500 bg-red-50 dark:bg-red-950/20 border border-red-100 rounded-2xl">
        دسترسی غیرمجاز. لطفاً مجدداً وارد شوید.
      </div>
    );
  }

  const teacherProfile = await prisma.teacherProfile.findUnique({
    where: { userId },
    include: {
      classes: {
        include: {
          _count: {
            select: { enrollments: true },
          },
        },
      },
    },
  });

  if (!teacherProfile) {
    return (
      <div className="text-center py-12 text-sm text-slate-500 bg-slate-50 border border-slate-100 rounded-2xl">
        پروفایل معلم برای کاربری شما یافت نشد.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">کلاس‌های آموزشی من</h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">لیست کلاس‌هایی که تدریس آن‌ها بر عهده شماست</p>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teacherProfile.classes.map((cls) => (
          <Link
            key={cls.id}
            href={`/teacher/classes/${cls.id}`}
            className="block group"
          >
            <Card className="hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-all duration-300">
              <CardContent className="p-6 flex flex-col justify-between h-44">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-violet-500/10 text-violet-600 dark:text-violet-400 rounded-xl">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-primary-500 font-bold group-hover:translate-x-[-3px] transition-transform">
                    <span>ورود به کلاس</span>
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {cls.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 font-semibold">
                    <Users className="w-4 h-4" />
                    <span>{cls._count.enrollments} دانش‌آموز ثبت‌نام شده</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
        {teacherProfile.classes.length === 0 && (
          <div className="col-span-full py-16 text-center text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            شما هنوز به هیچ کلاسی اختصاص داده نشده‌اید.
          </div>
        )}
      </div>
    </div>
  );
}
