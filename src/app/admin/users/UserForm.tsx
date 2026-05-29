'use client';

import { useState } from 'react';
import { createUser } from './actions';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { UserPlus } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export function UserForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const result = await createUser(formData);

    if (result?.error) {
      setError(result.error);
      toast.error(result.error);
    } else {
      e.currentTarget.reset();
      toast.success('کاربر جدید با موفقیت ثبت گردید.');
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
            <div className="p-2 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <UserPlus className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">افزودن کاربر جدید</h3>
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
              label="نام و نام خانوادگی" 
              placeholder="مثال: علی حسینی" 
            />
            
            <Input 
              name="username" 
              required 
              label="نام کاربری" 
              placeholder="مثال: ali_hoseini" 
            />

            <Input 
              name="password" 
              type="password" 
              required 
              label="رمز عبور" 
              placeholder="••••••••" 
            />

            <Select 
              name="role" 
              label="نقش کاربر در سیستم"
              options={[
                { value: 'STUDENT', label: 'دانش‌آموز' },
                { value: 'TEACHER', label: 'معلم / دبیر' },
                { value: 'ADMIN', label: 'مدیر کل سیستم' },
              ]}
            />

            <div className="md:col-span-2 flex justify-end mt-2">
              <Button type="submit" isLoading={loading} className="px-6 h-11 text-xs font-bold rounded-xl">
                {loading ? 'در حال ثبت...' : 'ثبت و ایجاد کاربر جدید'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
