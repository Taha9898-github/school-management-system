'use client';

import { useTransition } from 'react';
import { deleteUser } from './actions';
import { Trash2, UserCheck, Shield, GraduationCap, School } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableCell 
} from '@/components/ui/table';
import { toast } from 'sonner';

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
    if (confirm('آیا از حذف این کاربر اطمینان دارید؟ تمامی داده‌های وابسته نیز حذف خواهند شد.')) {
      startTransition(async () => {
        try {
          const res = await deleteUser(id);
          if (res?.error) {
            toast.error(res.error);
          } else {
            toast.success('کاربر با موفقیت از سیستم حذف گردید.');
            router.refresh();
          }
        } catch (err) {
          toast.error('خطایی در هنگام حذف رخ داد.');
        }
      });
    }
  };

  const roleNames: Record<string, string> = {
    ADMIN: 'مدیر کل',
    TEACHER: 'دبیر / معلم',
    STUDENT: 'دانش‌آموز',
  };

  const roleStyles: Record<string, { badge: string; icon: any }> = {
    ADMIN: { 
      badge: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20', 
      icon: Shield 
    },
    TEACHER: { 
      badge: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20', 
      icon: School 
    },
    STUDENT: { 
      badge: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20', 
      icon: GraduationCap 
    },
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>نام و نام خانوادگی</TableHead>
          <TableHead>نام کاربری</TableHead>
          <TableHead>نقش کاربری</TableHead>
          <TableHead className="text-center">عملیات</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => {
          const roleConfig = roleStyles[user.role] || { 
            badge: 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20', 
            icon: UserCheck 
          };
          const RoleIcon = roleConfig.icon;

          return (
            <TableRow key={user.id}>
              <TableCell className="font-semibold text-slate-800 dark:text-slate-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 font-semibold border border-slate-100 dark:border-slate-800/80">
                    {user.name.charAt(0)}
                  </div>
                  <span>{user.name}</span>
                </div>
              </TableCell>
              <TableCell className="text-slate-600 dark:text-slate-400 font-medium">@{user.username}</TableCell>
              <TableCell>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${roleConfig.badge}`}>
                  <RoleIcon className="w-3.5 h-3.5" />
                  {roleNames[user.role] || user.role}
                </span>
              </TableCell>
              <TableCell className="text-center">
                <button
                  onClick={() => handleDelete(user.id)}
                  disabled={isPending}
                  className="inline-flex items-center justify-center text-red-500 hover:text-white hover:bg-red-500 border border-red-500/20 p-2 rounded-xl transition-all duration-200 disabled:opacity-50 active:scale-95"
                  title="حذف کاربر"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </TableCell>
            </TableRow>
          );
        })}
        {users.length === 0 && (
          <TableRow>
            <TableCell colSpan={4} className="py-12 text-center text-slate-400 dark:text-slate-500 font-medium">
              هیچ کاربری یافت نشد.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
