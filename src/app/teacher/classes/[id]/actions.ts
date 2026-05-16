'use server';

import { prisma } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function addGrade(data: FormData) {
  const studentProfileId = data.get('studentProfileId') as string;
  const subjectId = data.get('subjectId') as string;
  const teacherProfileId = data.get('teacherProfileId') as string;
  const score = parseFloat(data.get('score') as string);
  const comment = data.get('comment') as string;
  const classId = data.get('classId') as string;

  if (isNaN(score) || score < 0 || score > 20) {
    return { error: 'نمره باید بین ۰ تا ۲۰ باشد' };
  }

  try {
    await prisma.grade.create({
      data: {
        score,
        comment: comment || null,
        studentProfileId,
        subjectId,
        teacherProfileId,
      },
    });

    revalidatePath(`/teacher/classes/${classId}`);
    return { success: true };
  } catch (error) {
    console.error(error);
    return { error: 'خطا در ثبت نمره' };
  }
}
