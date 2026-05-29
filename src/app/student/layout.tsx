import { headers } from 'next/headers';
import { prisma } from '@/lib/db';
import { DashboardLayout } from '@/components/layout/dashboard-layout';

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const userId = headersList.get('x-user-id') || '';

  const user = userId 
    ? await prisma.user.findUnique({ where: { id: userId } }) 
    : null;

  return (
    <DashboardLayout 
      role="STUDENT" 
      userName={user?.name || undefined} 
      userUsername={user?.username || undefined}
    >
      {children}
    </DashboardLayout>
  );
}
