'use client';

import { useState } from 'react';
import { addGrade } from './actions';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export function GradeForm({ 
  studentProfileId, 
  subjects, 
  teacherProfileId,
  classId,
  onClose
}: { 
  studentProfileId: string;
  subjects: { id: string; name: string }[];
  teacherProfileId: string;
  classId: string;
  onClose: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    formData.append('studentProfileId', studentProfileId);
    formData.append('teacherProfileId', teacherProfileId);
    formData.append('classId', classId);

    const result = await addGrade(formData);

    if (result?.error) {
      setError(result.error);
      toast.error(result.error);
      setLoading(false);
    } else {
      toast.success('نمره دانش‌آموز با موفقیت ثبت گردید.');
      setLoading(false);
      onClose();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 mt-4 space-y-4"
    >
      <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">ثبت نمره جدید برای درس</h4>
      {error && (
        <div className="text-red-500 text-[10px] bg-red-50 dark:bg-red-950/20 p-2 rounded-lg text-center font-bold">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Select 
          name="subjectId" 
          label="درس مربوطه"
          required
        >
          {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </Select>

        <Input 
          type="number" 
          step="0.25" 
          name="score" 
          required 
          label="نمره (۰ تا ۲۰)" 
          placeholder="مثال: ۱۸.۵" 
        />

        <Input 
          type="text" 
          name="comment" 
          label="توضیحات (اختیاری)" 
          placeholder="توضیحات معلم..." 
        />

        <div className="flex justify-end gap-2.5 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>انصراف</Button>
          <Button type="submit" size="sm" isLoading={loading}>
            {loading ? 'در حال ثبت...' : 'ثبت نمره'}
          </Button>
        </div>
      </form>
    </motion.div>
  );
}
