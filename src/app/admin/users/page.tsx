import { prisma } from '@/lib/db';
import { UserForm } from './UserForm';
import { UserTable } from './UserTable';

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">مدیریت کاربران سامانه</h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">ثبت‌نام، تعیین سطح دسترسی و ویرایش اطلاعات اعضای کادر آموزشی و دانش‌آموزان</p>
      </div>
      
      {/* Form Component */}
      <UserForm />
      
      {/* Table Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">لیست کاربران فعال</h3>
          <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full text-slate-500 font-bold border border-slate-200/50 dark:border-slate-800/50">
            {users.length} کاربر ثبت شده
          </span>
        </div>
        <UserTable users={users} />
      </div>
    </div>
  );
}
