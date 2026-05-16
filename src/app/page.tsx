import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6 sm:p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-center flex flex-col space-y-8">
        <div className="bg-blue-100 p-6 rounded-full shadow-sm">
          <GraduationCap className="h-16 w-16 text-blue-600" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-center text-gray-900 tracking-tight">
          سیستم مدیریت هوشمند مدرسه
        </h1>
        <p className="text-lg text-gray-600 text-center max-w-2xl leading-relaxed">
          یک پلتفرم جامع برای ارتباط مؤثر بین مدیران، معلمان و دانش‌آموزان. 
          مدیریت کلاس‌ها، ثبت نمرات و پیگیری پیشرفت تحصیلی در یک محیط یکپارچه.
        </p>
        <div className="flex gap-4 mt-8">
          <Link 
            href="/login" 
            className="rounded-full bg-blue-600 text-white px-8 py-3.5 font-medium hover:bg-blue-500 transition-colors shadow-sm hover:shadow-md text-base"
          >
            ورود به سیستم
          </Link>
        </div>
      </div>
    </main>
  );
}
