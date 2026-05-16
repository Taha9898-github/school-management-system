'use client';

import { useTransition } from 'react';
import { deleteClass } from './actions';
import { Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

type ClassItem = {
  id: string;
  name: string;
  teacher: { user: { name: string } } | null;
  _count: { enrollments: number };
};

export function ClassTable({ classes }: { classes: ClassItem[] }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = (id: string) => {
    if (confirm('آیا از حذف این کلاس اطمینان دارید؟ تمامی اطلاعات مرتبط حذف خواهند شد.')) {
      startTransition(async () => {
        await deleteClass(id);
        router.refresh();
      });
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-right text-sm text-gray-500">
          <thead className="text-xs text-gray-700 bg-gray-50 border-b border-gray-200">
            <tr>
              <th scope="col" className="px-6 py-4 font-bold">نام کلاس</th>
              <th scope="col" className="px-6 py-4 font-bold">معلم</th>
              <th scope="col" className="px-6 py-4 font-bold">تعداد دانش‌آموزان</th>
              <th scope="col" className="px-6 py-4 font-bold text-center">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((cls) => (
              <tr key={cls.id} className="bg-white border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{cls.name}</td>
                <td className="px-6 py-4">{cls.teacher?.user.name || <span className="text-gray-400">بدون معلم</span>}</td>
                <td className="px-6 py-4">{cls._count.enrollments} نفر</td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => handleDelete(cls.id)}
                    disabled={isPending}
                    className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-2 rounded-lg transition-colors disabled:opacity-50"
                    title="حذف"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {classes.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                  هیچ کلاسی یافت نشد.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
