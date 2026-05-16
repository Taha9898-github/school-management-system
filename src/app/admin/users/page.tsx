import { prisma } from '@/lib/db';
import { UserForm } from './UserForm';
import { UserTable } from './UserTable';

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">مدیریت کاربران</h2>
      </div>
      
      <UserForm />
      
      <div className="mt-8">
        <h3 className="text-lg font-bold text-gray-900 mb-4">لیست کاربران</h3>
        <UserTable users={users} />
      </div>
    </div>
  );
}
