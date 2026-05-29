'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogIn, GraduationCap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'خطایی رخ داده است');
      } else {
        router.push('/dashboard');
        router.refresh();
      }
    } catch (err) {
      setError('خطا در برقراری ارتباط با سرور');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background decoration grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808007_1px,transparent_1px),linear-gradient(to_bottom,#80808007_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Floating ambient lights */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-primary-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-secondary-500/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="w-full max-w-md z-10"
      >
        <Card className="border border-slate-200/80 dark:border-slate-800/80 shadow-premium-lg">
          <CardHeader className="flex flex-col items-center justify-center p-8 bg-gradient-to-r from-primary-600/5 to-secondary-600/5">
            <div className="p-3 bg-gradient-to-tr from-primary-600 to-secondary-600 rounded-2xl shadow-premium text-white mb-4">
              <GraduationCap className="h-8 w-8" />
            </div>
            <CardTitle className="text-center text-2xl font-bold tracking-tight bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
              ورود به پنل کاربری دانا
            </CardTitle>
            <p className="mt-1 text-center text-xs text-slate-400 dark:text-slate-500 font-medium">
              سامانه هوشمند و یکپارچه مدیریت آموزشی مدرسه
            </p>
          </CardHeader>
          <CardContent className="p-8">
            <form className="space-y-5" onSubmit={handleLogin}>
              {error && (
                <div className="bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 p-3.5 rounded-xl text-xs text-center border border-red-100 dark:border-red-900/30 font-medium">
                  {error}
                </div>
              )}

              <div className="space-y-4">
                <Input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  label="نام کاربری"
                  placeholder="نام کاربری خود را وارد کنید"
                />

                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  label="رمز عبور"
                  placeholder="••••••••"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  isLoading={loading}
                  className="w-full h-11 text-sm font-semibold rounded-xl"
                >
                  {loading ? 'در حال ورود...' : 'ورود به حساب کاربری'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
