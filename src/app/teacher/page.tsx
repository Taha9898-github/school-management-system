import { prisma } from '@/lib/db';
import { headers } from 'next/headers';
import Link from 'next/link';

export default async function TeacherDashboardPage() {
  const headersList = await headers();
  const userId = headersList.get('x-user-id');

  if (!userId) {
    return <div>دسترسی غیرمجاز</div>;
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
    return <div>پروفایل معلم یافت نشد</div>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">کلاس‌های من</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teacherProfile.classes.map((cls) => (
          <Link
            key={cls.id}
            href={`/teacher/classes/${cls.id}`}
            className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-2">{cls.name}</h3>
            <p className="text-sm text-gray-500">{cls._count.enrollments} دانش‌آموز</p>
          </Link>
        ))}
        {teacherProfile.classes.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-2xl border border-gray-100">
            شما هنوز به هیچ کلاسی اختصاص داده نشده‌اید.
          </div>
        )}
      </div>
    </div>
  );
}
