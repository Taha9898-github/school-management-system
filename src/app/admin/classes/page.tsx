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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">مدیریت کلاس‌ها</h2>
      </div>
      
      <ClassForm teachers={teachers} />
      
      <div className="mt-8">
        <h3 className="text-lg font-bold text-gray-900 mb-4">لیست کلاس‌ها</h3>
        <ClassTable classes={classes} />
      </div>
    </div>
  );
}
