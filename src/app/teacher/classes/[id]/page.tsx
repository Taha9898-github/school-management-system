import { prisma } from '@/lib/db';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { StudentItem } from './StudentItem';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';

export default async function TeacherClassPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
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
  });

  if (!teacherProfile) {
    return (
      <div className="text-center py-12 text-sm text-slate-500 bg-slate-50 border border-slate-100 rounded-2xl">
        پروفایل معلم یافت نشد.
      </div>
    );
  }

  const classData = await prisma.class.findUnique({
    where: {
      id,
      teacherId: teacherProfile.id,
    },
    include: {
      subjects: true,
      enrollments: {
        include: {
          student: {
            include: {
              user: true,
              grades: {
                where: {
                  subject: { classId: id },
                },
                include: { subject: true },
                orderBy: { date: 'desc' },
              },
            },
          },
        },
      },
    },
  });

  if (!classData) {
    return notFound();
  }

  return (
    <div className="space-y-8">
      {/* Top Header / Back Button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link 
            href="/teacher" 
            className="p-2.5 bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-800/60 rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 shadow-premium transition-all duration-200"
          >
            <ArrowRight className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-violet-500" />
              <span>کلاس {classData.name}</span>
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">مشاهده جزئیات کلاس، لیست دانش‌آموزان و ثبت نمره جدید</p>
          </div>
        </div>
        <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-slate-500 font-bold border border-slate-200/50 dark:border-slate-800/50">
          {classData.enrollments.length} دانش‌آموز ثبت‌نام شده
        </span>
      </div>

      {/* Students List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classData.enrollments.map((enrollment) => (
          <StudentItem
            key={enrollment.student.id}
            student={enrollment.student}
            subjects={classData.subjects}
            teacherProfileId={teacherProfile.id}
            classId={classData.id}
          />
        ))}

        {classData.enrollments.length === 0 && (
          <div className="col-span-full py-16 text-center text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl">
            هیچ دانش‌آموزی در این کلاس ثبت‌نام نکرده است.
          </div>
        )}
      </div>
    </div>
  );
}
