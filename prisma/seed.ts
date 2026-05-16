import { prisma } from '../src/lib/db';
import bcrypt from 'bcryptjs';

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10);

  // Create Admin
  const admin = await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      name: 'مدیر سیستم',
      username: 'admin',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  // Create Teacher
  const teacher = await prisma.user.upsert({
    where: { username: 'teacher1' },
    update: {},
    create: {
      name: 'معلم نمونه',
      username: 'teacher1',
      password: hashedPassword,
      role: 'TEACHER',
      teacherProfile: {
        create: {}
      }
    },
  });

  // Create Student
  const student = await prisma.user.upsert({
    where: { username: 'student1' },
    update: {},
    create: {
      name: 'دانش‌آموز اول',
      username: 'student1',
      password: hashedPassword,
      role: 'STUDENT',
      studentProfile: {
        create: {}
      }
    },
  });

  // Fetch profiles since we just created them
  const teacherProfile = await prisma.teacherProfile.findUnique({ where: { userId: teacher.id } });
  const studentProfile = await prisma.studentProfile.findUnique({ where: { userId: student.id } });

  if (teacherProfile && studentProfile) {
    // Create Class
    const mathClass = await prisma.class.create({
      data: {
        name: 'کلاس ریاضی پایه دهم',
        teacherId: teacherProfile.id,
      }
    });

    // Create Subject
    const mathSubject = await prisma.subject.create({
      data: {
        name: 'ریاضیات گسسته',
        classId: mathClass.id,
      }
    });

    // Enroll Student
    await prisma.enrollment.create({
      data: {
        classId: mathClass.id,
        studentProfileId: studentProfile.id,
      }
    });

    console.log('Database has been seeded! 🌱');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
