'use server';

import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function createClass(data: FormData) {
  const name = data.get('name') as string;
  const teacherId = data.get('teacherId') as string;

  if (!name) {
    return { error: 'نام کلاس الزامی است' };
  }

  try {
    await prisma.class.create({
      data: {
        name,
        teacherId: teacherId ? teacherId : null,
      },
    });

    revalidatePath('/admin/classes');
    return { success: true };
  } catch (error) {
    console.error(error);
    return { error: 'خطا در ایجاد کلاس' };
  }
}

export async function deleteClass(id: string) {
  try {
    await prisma.class.delete({ where: { id } });
    revalidatePath('/admin/classes');
    return { success: true };
  } catch (error) {
    console.error(error);
    return { error: 'خطا در حذف کلاس' };
  }
}
