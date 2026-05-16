'use server';

import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import bcrypt from 'bcryptjs';

export async function createUser(data: FormData) {
  const name = data.get('name') as string;
  const username = data.get('username') as string;
  const password = data.get('password') as string;
  const role = data.get('role') as string;

  if (!name || !username || !password || !role) {
    return { error: 'تمامی فیلدها الزامی هستند' };
  }

  try {
    const existingUser = await prisma.user.findUnique({ where: { username } });
    if (existingUser) {
      return { error: 'نام کاربری از قبل وجود دارد' };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      const newUser = await tx.user.create({
        data: {
          name,
          username,
          password: hashedPassword,
          role,
        },
      });

      if (role === 'TEACHER') {
        await tx.teacherProfile.create({ data: { userId: newUser.id } });
      } else if (role === 'STUDENT') {
        await tx.studentProfile.create({ data: { userId: newUser.id } });
      }
    });

    revalidatePath('/admin/users');
    return { success: true };
  } catch (error) {
    console.error(error);
    return { error: 'خطا در ایجاد کاربر' };
  }
}

export async function deleteUser(id: string) {
  try {
    await prisma.user.delete({ where: { id } });
    revalidatePath('/admin/users');
    return { success: true };
  } catch (error) {
    console.error(error);
    return { error: 'خطا در حذف کاربر' };
  }
}
