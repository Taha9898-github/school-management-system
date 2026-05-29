import { prisma } from '@/lib/db';
import { headers } from 'next/headers';
import { GraduationCap, BookOpen, User, Calendar, MessageSquare, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default async function StudentDashboardPage() {
  const headersList = await headers();
  const userId = headersList.get('x-user-id');

  if (!userId) {
    return (
      <div className="text-center py-12 text-sm text-red-500 bg-red-50 dark:bg-red-950/20 border border-red-100 rounded-2xl">
        دسترسی غیرمجاز. لطفاً مجدداً وارد شوید.
      </div>
    );
  }

  const studentProfile = await prisma.studentProfile.findUnique({
    where: { userId },
    include: {
      user: true,
      enrollments: {
        include: {
          class: {
            include: {
              teacher: { include: { user: true } },
              subjects: true,
            },
          },
        },
      },
      grades: {
        include: {
          subject: true,
        },
        orderBy: { date: 'desc' },
      },
    },
  });

  if (!studentProfile) {
    return (
      <div className="text-center py-12 text-sm text-slate-500 bg-slate-50 border border-slate-100 rounded-2xl">
        پروفایل دانش‌آموز یافت نشد.
      </div>
    );
  }

  // Calculate subject averages
  const subjectGroups: Record<string, { name: string; sum: number; count: number }> = {};
  studentProfile.grades.forEach(grade => {
    if (!subjectGroups[grade.subjectId]) {
      subjectGroups[grade.subjectId] = { name: grade.subject.name, sum: 0, count: 0 };
    }
    subjectGroups[grade.subjectId].sum += grade.score;
    subjectGroups[grade.subjectId].count += 1;
  });

  const subjectAverages = Object.values(subjectGroups).map(g => ({
    name: g.name,
    average: (g.sum / g.count).toFixed(2),
  }));

  const overallAverage = Object.values(subjectGroups).length > 0 
    ? (Object.values(subjectGroups).reduce((acc, curr) => acc + (curr.sum / curr.count), 0) / Object.values(subjectGroups).length).toFixed(2)
    : 'هنوز نمره‌ای ثبت نشده است';

  return (
    <div className="space-y-8">
      {/* Welcome Title */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">سلام، {studentProfile.user.name} عزیز!</h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">به سامانه آموزشی دانا خوش آمدید. کارنامه و برنامه کلاسی خود را در زیر بررسی کنید.</p>
      </div>

      {/* Metric Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Student ID */}
        <Card className="border-none relative overflow-hidden group">
          <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900 pointer-events-none -z-10" />
          <CardContent className="p-6 flex items-center justify-between">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">شماره دانش‌آموزی</span>
              <p className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">{studentProfile.user.username}</p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">کد منحصر به فرد دانش‌آموز</p>
            </div>
            <div className="p-4 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white shadow-premium transition-transform duration-300 group-hover:scale-110">
              <User className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>

        {/* Classes enrolled */}
        <Card className="border-none relative overflow-hidden group">
          <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900 pointer-events-none -z-10" />
          <CardContent className="p-6 flex items-center justify-between">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">تعداد کلاس‌های فعال</span>
              <p className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">{studentProfile.enrollments.length}</p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">کلاس‌های در حال تدریس</p>
            </div>
            <div className="p-4 rounded-2xl bg-gradient-to-tr from-sky-600 to-sky-500 text-white shadow-premium transition-transform duration-300 group-hover:scale-110">
              <BookOpen className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>

        {/* GPA */}
        <Card className="border-none relative overflow-hidden group">
          <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900 pointer-events-none -z-10" />
          <CardContent className="p-6 flex items-center justify-between">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">معدل کل نمرات</span>
              <p className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">{overallAverage}</p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">میانگین کل دوره تحصیلی</p>
            </div>
            <div className="p-4 rounded-2xl bg-gradient-to-tr from-violet-600 to-violet-500 text-white shadow-premium transition-transform duration-300 group-hover:scale-110">
              <GraduationCap className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grid splits */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enrolled Classes list */}
        <Card>
          <CardContent className="p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">کلاس‌های ثبت‌نام شده</h3>
            <div className="space-y-4">
              {studentProfile.enrollments.map((enrollment) => (
                <div 
                  key={enrollment.class.id} 
                  className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex justify-between items-center transition-colors"
                >
                  <div className="space-y-1">
                    <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200">{enrollment.class.name}</h4>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">
                      معلم کلاس: {enrollment.class.teacher?.user.name || 'نامشخص'}
                    </p>
                  </div>
                  <span className="text-[10px] bg-slate-100 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800/50 px-2.5 py-1 rounded-full text-slate-500 font-bold">
                    {enrollment.class.subjects.length} درس فعال
                  </span>
                </div>
              ))}
              {studentProfile.enrollments.length === 0 && (
                <p className="text-slate-400 dark:text-slate-500 text-xs text-center py-6">شما در هیچ کلاسی ثبت‌نام نشده‌اید.</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Grades History & averages */}
        <Card className="flex flex-col">
          <CardContent className="p-6 space-y-6 flex-1 flex flex-col justify-between">
            {/* Averages */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Award className="w-4.5 h-4.5 text-violet-500" />
                <span>میانگین تفکیکی دروس</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {subjectAverages.map((sub, idx) => (
                  <div 
                    key={idx} 
                    className="flex justify-between items-center text-xs p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-200/20 dark:border-slate-800/20 font-bold text-slate-700 dark:text-slate-300"
                  >
                    <span>{sub.name}</span>
                    <span className="text-primary-600 dark:text-primary-400 text-sm">{sub.average}</span>
                  </div>
                ))}
                {subjectAverages.length === 0 && (
                  <p className="text-slate-400 dark:text-slate-500 text-xs py-2 col-span-full">نمره‌ای ثبت نشده است.</p>
                )}
              </div>
            </div>

            {/* Recent grades list */}
            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800/50">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Calendar className="w-4.5 h-4.5 text-emerald-500" />
                <span>آخرین نمرات ثبت شده</span>
              </h3>
              <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                {studentProfile.grades.slice(0, 4).map(grade => (
                  <div 
                    key={grade.id} 
                    className="p-3.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200/40 dark:border-slate-800/40 space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-extrabold text-xs text-slate-800 dark:text-slate-200">{grade.subject.name}</span>
                      <span className="font-extrabold text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-lg">
                        {grade.score}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-slate-400 dark:text-slate-500 font-semibold">
                      <span>{new Date(grade.date).toLocaleDateString('fa-IR')}</span>
                      {grade.comment && (
                        <span className="flex items-center gap-1 italic max-w-[70%] truncate">
                          <MessageSquare className="w-3 h-3 text-slate-400" />
                          <span>« {grade.comment} »</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
                {studentProfile.grades.length === 0 && (
                  <p className="text-slate-400 dark:text-slate-500 text-xs py-2">نمره‌ای ثبت نشده است.</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
