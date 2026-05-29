'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export function DashboardCharts({ 
  teacherCount, 
  studentCount 
}: { 
  teacherCount: number; 
  studentCount: number 
}) {
  const enrollmentData = [
    { name: 'مهر', count: 120 },
    { name: 'آبان', count: 125 },
    { name: 'آذر', count: 130 },
    { name: 'دی', count: 128 },
    { name: 'بهمن', count: 135 },
    { name: 'اسفند', count: 142 },
  ];

  const roleData = [
    { name: 'معلمان', value: teacherCount || 1 },
    { name: 'دانش‌آموزان', value: studentCount || 1 },
  ];

  const COLORS = ['#6366f1', '#0ea5e9'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-sm font-bold text-slate-800 dark:text-slate-200">روند ثبت‌نام دانش‌آموزان</CardTitle>
          <CardDescription className="text-xs">رشد تعداد دانش‌آموزان در سال تحصیلی جاری</CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={enrollmentData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0f172a', 
                  border: 'none', 
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                  direction: 'rtl'
                }} 
              />
              <Area type="monotone" dataKey="count" name="تعداد دانش‌آموزان" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorCount)" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-bold text-slate-800 dark:text-slate-200">توزیع کاربران سیستم</CardTitle>
          <CardDescription className="text-xs">نسبت تعداد معلمان به دانش‌آموزان</CardDescription>
        </CardHeader>
        <CardContent className="h-72 flex flex-col justify-center items-center">
          <div className="w-full h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={roleData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {roleData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0f172a', 
                    border: 'none', 
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                    direction: 'rtl'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-4 text-xs font-semibold text-slate-600 dark:text-slate-400 mt-2">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#6366f1]" />معلمان</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#0ea5e9]" />دانش‌آموزان</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
