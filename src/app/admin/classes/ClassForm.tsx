'use client';

import { useState } from 'react';
import { createClass } from './actions';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { BookOpen } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

type Teacher = {
  id: string;
  user: { name: string };
};

export function ClassForm({ teachers }: { teachers: Teacher[] }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const result = await createClass(formData);

    if (result?.error) {
      setError(result.error);
      toast.error(result.error);
    } else {
      e.currentTarget.reset();
      toast.success('کلاس جدید با موفقیت ایجاد و ثبت شد.');
      router.refresh();
    }
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="mb-8 border border-slate-200/80 dark:border-slate-800/80 shadow-premium">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-violet-500/10 text-violet-600 dark:text-violet-400 rounded-xl">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">ثبت کلاس جدید</h3>
          </div>

          {error && (
            <div className="mb-4 text-xs font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20 p-3.5 rounded-xl border border-red-100 dark:border-red-900/30 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Input 
              name="name" 
              required 
              label="نام کلاس آموزشی" 
              placeholder="مثال: ریاضی دهم، ادبیات یازدهم" 
            />

            <Select 
              name="teacherId" 
              label="دبیر مربوطه"
            >
              <option value="">بدون دبیر (انتخاب بعداً)</option>
              {teachers.map(t => (
                <option key={t.id} value={t.id}>{t.user.name}</option>
              ))}
            </Select>

            <div className="md:col-span-2 flex justify-end mt-2">
              <Button type="submit" isLoading={loading} className="px-6 h-11 text-xs font-bold rounded-xl">
                {loading ? 'در حال ثبت...' : 'ثبت و ایجاد کلاس آموزشی'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
