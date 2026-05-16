'use client';

import { useState } from 'react';
import { addGrade } from './actions';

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
      setLoading(false);
    } else {
      setLoading(false);
      onClose();
    }
  };

  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mt-4">
      <h4 className="font-bold text-gray-800 mb-3 text-sm">ثبت نمره جدید</h4>
      {error && <div className="text-red-500 text-xs mb-2">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">درس</label>
          <select name="subjectId" className="w-full text-sm rounded border-gray-300 ring-1 ring-inset ring-gray-300 py-1.5 px-2 bg-white outline-none" required>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">نمره (۰ تا ۲۰)</label>
          <input type="number" step="0.25" name="score" required className="w-full text-sm rounded border-gray-300 ring-1 ring-inset ring-gray-300 py-1.5 px-2 outline-none" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">توضیحات (اختیاری)</label>
          <input type="text" name="comment" className="w-full text-sm rounded border-gray-300 ring-1 ring-inset ring-gray-300 py-1.5 px-2 outline-none" />
        </div>
        <div className="flex justify-end gap-2 mt-2">
          <button type="button" onClick={onClose} className="px-3 py-1.5 text-xs text-gray-600 bg-white border border-gray-300 rounded hover:bg-gray-50">انصراف</button>
          <button type="submit" disabled={loading} className="px-3 py-1.5 text-xs text-white bg-blue-600 rounded hover:bg-blue-500 disabled:opacity-70">
            {loading ? 'در حال ثبت...' : 'ثبت'}
          </button>
        </div>
      </form>
    </div>
  );
}
