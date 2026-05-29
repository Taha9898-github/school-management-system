import Link from "next/link";
import { GraduationCap, ShieldAlert, Award, CalendarDays } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: ShieldAlert,
      title: "پنل مدیریت کامل",
      desc: "کنترل دسترسی‌ها، ثبت نام معلمان و دانش‌آموزان و تعریف کلا‌س‌ها به ساده‌ترین شکل.",
    },
    {
      icon: Award,
      title: "ثبت نمرات و کارنامه دانا",
      desc: "ثبت نمرات توسط دبیران با نمودارهای آماری آنلاین و دسترسی لحظه‌ای دانش‌آموزان.",
    },
    {
      icon: CalendarDays,
      title: "تقویم هوشمند جلالی",
      desc: "پیگیری کلاس‌ها، برنامه هفتگی و زمان برگزاری آزمون‌ها بر اساس تقویم شمسی.",
    },
  ];

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden px-4 sm:px-6 lg:px-8 py-16">
      {/* Background decoration grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Floating ambient light */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary-500/10 dark:bg-primary-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-secondary-500/10 dark:bg-secondary-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl w-full flex flex-col items-center text-center space-y-12">
        {/* Header Icon */}
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-600 to-secondary-600 rounded-3xl blur-md opacity-30 animate-pulse" />
          <div className="relative bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-5 rounded-3xl shadow-premium">
            <GraduationCap className="h-12 w-12 text-primary-600 dark:text-primary-400" />
          </div>
        </div>

        {/* Title */}
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight bg-gradient-to-r from-primary-600 via-primary-500 to-secondary-500 bg-clip-text text-transparent leading-none">
            سامانه هوشمند مدارس دانا
          </h1>
          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-2xl mx-auto">
            یک پلتفرم مدرن و یکپارچه برای مدیریت امور آموزشی، ثبت نمرات، کنترل کلاس‌ها و ارتباط مستمر میان کادر مدرسه، دبیران و دانش‌آموزان.
          </p>
        </div>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Link 
            href="/login" 
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 text-white font-semibold px-10 py-4 shadow-premium hover:shadow-premium-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] text-base"
          >
            ورود به سیستم
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full pt-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div 
                key={idx} 
                className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 shadow-premium hover:shadow-premium-lg transition-all duration-300 text-right flex flex-col justify-between group"
              >
                <div>
                  <div className="p-3 w-fit rounded-xl bg-slate-50 dark:bg-slate-800 text-primary-500 group-hover:bg-gradient-to-tr group-hover:from-primary-600 group-hover:to-secondary-600 group-hover:text-white transition-all duration-300 mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-2">{feat.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
