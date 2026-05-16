import { prisma } from '@/lib/db';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { StudentItem } from './StudentItem';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default async function TeacherClassPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const headersList = await headers();
  const userId = headersList.get('x-user-id');

  if (!userId) {
    return <div>دسترسی غیرمجاز</div>;
  }

  const teacherProfile = await prisma.teacherProfile.findUnique({
    where: { userId },
  });

  if (!teacherProfile) {
    return <div>پروفایل معلم یافت نشد</div>;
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
    <div className="space-y-6">
      <div className="flex items-center space-x-reverse space-x-4">
        <Link href="/teacher" className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 transition-colors border border-gray-100 text-gray-500">
          <ArrowRight className="w-5 h-5" />
        </Link>
        <h2 className="text-2xl font-bold text-gray-900">{classData.name} - لیست دانش‌آموزان</h2>
      </div>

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
          <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-2xl border border-gray-100">
            هیچ دانش‌آموزی در این کلاس ثبت‌نام نکرده است.
          </div>
        )}
      </div>
    </div>
  );
}
