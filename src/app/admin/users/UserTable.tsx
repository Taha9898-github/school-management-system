'use client';

import { useTransition } from 'react';
import { deleteUser } from './actions';
import { Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

type User = {
  id: string;
  name: string;
  username: string;
  role: string;
  createdAt: Date;
};

export function UserTable({ users }: { users: User[] }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = (id: string) => {
    if (confirm('آیا از حذف این کاربر اطمینان دارید؟')) {
      startTransition(async () => {
        await deleteUser(id);
        router.refresh();
      });
    }
  };

  const roleNames: Record<string, string> = {
    ADMIN: 'مدیر',
    TEACHER: 'معلم',
    STUDENT: 'دانش‌آموز',
  };

  const roleColors: Record<string, string> = {
    ADMIN: 'bg-purple-100 text-purple-800',
    TEACHER: 'bg-blue-100 text-blue-800',
    STUDENT: 'bg-green-100 text-green-800',
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-right text-sm text-gray-500">
          <thead className="text-xs text-gray-700 bg-gray-50 border-b border-gray-200">
            <tr>
              <th scope="col" className="px-6 py-4 font-bold">نام و نام خانوادگی</th>
              <th scope="col" className="px-6 py-4 font-bold">نام کاربری</th>
              <th scope="col" className="px-6 py-4 font-bold">نقش</th>
              <th scope="col" className="px-6 py-4 font-bold text-center">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="bg-white border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{user.name}</td>
                <td className="px-6 py-4">{user.username}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${roleColors[user.role]}`}>
                    {roleNames[user.role] || user.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => handleDelete(user.id)}
                    disabled={isPending}
                    className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-2 rounded-lg transition-colors disabled:opacity-50"
                    title="حذف"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                  هیچ کاربری یافت نشد.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
