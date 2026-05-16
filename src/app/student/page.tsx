import { prisma } from '@/lib/db';
import { headers } from 'next/headers';
import { GraduationCap, BookOpen, User } from 'lucide-react';

export default async function StudentDashboardPage() {
  const headersList = await headers();
  const userId = headersList.get('x-user-id');

  if (!userId) {
    return <div>دسترسی غیرمجاز</div>;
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
    return <div>پروفایل دانش‌آموز یافت نشد</div>;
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
    : 'بدون نمره';

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">سلام، {studentProfile.user.name}</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center space-x-reverse space-x-4">
          <div className="p-4 rounded-xl text-white bg-blue-500">
            <User className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">کد دانش‌آموزی</p>
            <p className="text-xl font-bold text-gray-900 mt-1">{studentProfile.user.username}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center space-x-reverse space-x-4">
          <div className="p-4 rounded-xl text-white bg-green-500">
            <BookOpen className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">تعداد کلاس‌ها</p>
            <p className="text-xl font-bold text-gray-900 mt-1">{studentProfile.enrollments.length}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center space-x-reverse space-x-4">
          <div className="p-4 rounded-xl text-white bg-purple-500">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">معدل کل</p>
            <p className="text-xl font-bold text-gray-900 mt-1">{overallAverage}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Enrolled Classes */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">کلاس‌های من</h3>
          <div className="space-y-4">
            {studentProfile.enrollments.map((enrollment) => (
              <div key={enrollment.class.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-gray-800">{enrollment.class.name}</h4>
                  <p className="text-xs text-gray-500 mt-1">
                    معلم: {enrollment.class.teacher?.user.name || 'نامشخص'}
                  </p>
                </div>
              </div>
            ))}
            {studentProfile.enrollments.length === 0 && (
              <p className="text-gray-500 text-sm text-center py-4">شما در هیچ کلاسی ثبت‌نام نشده‌اید.</p>
            )}
          </div>
        </div>

        {/* Grades and Averages */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">وضعیت نمرات</h3>
          
          <div className="mb-6">
            <h4 className="text-sm font-bold text-gray-700 mb-3 border-b pb-2">میانگین دروس</h4>
            <div className="space-y-2">
              {subjectAverages.map((sub, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm">
                  <span className="text-gray-700">{sub.name}</span>
                  <span className="font-bold text-blue-600">{sub.average}</span>
                </div>
              ))}
              {subjectAverages.length === 0 && (
                <p className="text-gray-500 text-xs">نمره‌ای ثبت نشده است.</p>
              )}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-700 mb-3 border-b pb-2">نمرات اخیر</h4>
            <div className="space-y-3">
              {studentProfile.grades.slice(0, 5).map(grade => (
                <div key={grade.id} className="p-3 bg-gray-50 rounded border border-gray-100">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-sm text-gray-800">{grade.subject.name}</span>
                    <span className="font-bold text-blue-600">{grade.score}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>{new Date(grade.date).toLocaleDateString('fa-IR')}</span>
                    {grade.comment && <span className="italic">"{grade.comment}"</span>}
                  </div>
                </div>
              ))}
              {studentProfile.grades.length === 0 && (
                <p className="text-gray-500 text-xs">نمره‌ای ثبت نشده است.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
