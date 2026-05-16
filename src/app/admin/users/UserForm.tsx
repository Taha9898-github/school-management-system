'use client';

import { useState } from 'react';
import { createUser } from './actions';
import { useRouter } from 'next/navigation';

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
    } else {
      e.currentTarget.reset();
      router.refresh();
    }
    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
      <h3 className="text-lg font-bold text-gray-900 mb-4">افزودن کاربر جدید</h3>
      {error && <div className="mb-4 text-sm text-red-500 bg-red-50 p-3 rounded-lg">{error}</div>}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">نام و نام خانوادگی</label>
          <input name="name" required className="w-full rounded-lg border-gray-300 ring-1 ring-inset ring-gray-300 py-2 px-3 text-gray-900 focus:ring-2 focus:ring-blue-600 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">نام کاربری</label>
          <input name="username" required className="w-full rounded-lg border-gray-300 ring-1 ring-inset ring-gray-300 py-2 px-3 text-gray-900 focus:ring-2 focus:ring-blue-600 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">رمز عبور</label>
          <input name="password" type="password" required className="w-full rounded-lg border-gray-300 ring-1 ring-inset ring-gray-300 py-2 px-3 text-gray-900 focus:ring-2 focus:ring-blue-600 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">نقش</label>
          <select name="role" className="w-full rounded-lg border-gray-300 ring-1 ring-inset ring-gray-300 py-2.5 px-3 text-gray-900 focus:ring-2 focus:ring-blue-600 bg-white outline-none">
            <option value="STUDENT">دانش‌آموز</option>
            <option value="TEACHER">معلم</option>
            <option value="ADMIN">مدیر</option>
          </select>
        </div>
        <div className="md:col-span-2 flex justify-end mt-2">
          <button type="submit" disabled={loading} className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-500 transition-colors disabled:opacity-70 font-medium">
            {loading ? 'در حال ثبت...' : 'ثبت کاربر'}
          </button>
        </div>
      </form>
    </div>
  );
}
