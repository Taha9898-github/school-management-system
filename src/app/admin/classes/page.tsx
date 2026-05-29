import { prisma } from '@/lib/db';
import { ClassForm } from './ClassForm';
import { ClassTable } from './ClassTable';

export default async function AdminClassesPage() {
  const [classes, teachers] = await Promise.all([
    prisma.class.findMany({
      include: {
        teacher: {
          include: {
            user: true,
          },
        },
        _count: {
          select: { enrollments: true },
        },
      },
      orderBy: { name: 'asc' },
    }),
    prisma.teacherProfile.findMany({
      include: {
        user: true,
      },
    }),
  ]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">مدیریت کلاس‌های درس</h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">تعریف دوره‌های آموزشی، تخصیص معلمان به کلاس‌ها و نظارت بر ثبت‌نام دانش‌آموزان</p>
      </div>
      
      {/* Class Form Component */}
      <ClassForm teachers={teachers} />
      
      {/* Table Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">لیست کلاس‌های فعال</h3>
          <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full text-slate-500 font-bold border border-slate-200/50 dark:border-slate-800/50">
            {classes.length} کلاس تعریف شده
          </span>
        </div>
        <ClassTable classes={classes} />
      </div>
    </div>
  );
}
