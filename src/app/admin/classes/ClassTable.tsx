'use client';

import { useTransition } from 'react';
import { deleteClass } from './actions';
import { Trash2, Users, School, BookOpen } from 'lucide-react';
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
    if (confirm('آیا از حذف این کلاس اطمینان دارید؟ تمام نمرات و ثبت‌نام‌های مرتبط حذف خواهند شد.')) {
      startTransition(async () => {
        try {
          const res = await deleteClass(id);
          if (res?.error) {
            toast.error(res.error);
          } else {
            toast.success('کلاس آموزشی با موفقیت از سیستم حذف گردید.');
            router.refresh();
          }
        } catch (err) {
          toast.error('خطایی در هنگام حذف رخ داد.');
        }
      });
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>نام کلاس درس</TableHead>
          <TableHead>دبیر کلاس</TableHead>
          <TableHead>تعداد دانش‌آموزان</TableHead>
          <TableHead className="text-center">عملیات</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {classes.map((cls) => (
          <TableRow key={cls.id}>
            <TableCell className="font-semibold text-slate-800 dark:text-slate-200">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 font-semibold border border-slate-100 dark:border-slate-800/80">
                  <BookOpen className="w-4 h-4 text-violet-500" />
                </div>
                <span>{cls.name}</span>
              </div>
            </TableCell>
            <TableCell className="text-slate-600 dark:text-slate-400 font-medium">
              {cls.teacher?.user.name ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <School className="w-3.5 h-3.5" />
                  {cls.teacher.user.name}
                </span>
              ) : (
                <span className="text-xs text-slate-400 dark:text-slate-500 italic">تعیین نشده</span>
              )}
            </TableCell>
            <TableCell className="text-slate-600 dark:text-slate-400 font-semibold">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 rounded-full text-xs">
                <Users className="w-3.5 h-3.5" />
                {cls._count.enrollments} نفر
              </span>
            </TableCell>
            <TableCell className="text-center">
              <button
                onClick={() => handleDelete(cls.id)}
                disabled={isPending}
                className="inline-flex items-center justify-center text-red-500 hover:text-white hover:bg-red-500 border border-red-500/20 p-2 rounded-xl transition-all duration-200 disabled:opacity-50 active:scale-95"
                title="حذف کلاس"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </TableCell>
          </TableRow>
        ))}
        {classes.length === 0 && (
          <TableRow>
            <TableCell colSpan={4} className="py-12 text-center text-slate-400 dark:text-slate-500 font-medium">
              هیچ کلاسی یافت نشد.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
