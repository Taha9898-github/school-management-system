'use client';

import { useState } from 'react';
import { GradeForm } from './GradeForm';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Plus, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Grade = {
  id: string;
  score: number;
  subject: { name: string };
  date: Date;
  comment: string | null;
};

export function StudentItem({
  student,
  subjects,
  teacherProfileId,
  classId
}: {
  student: {
    id: string;
    user: { name: string; username: string };
    grades: Grade[];
  };
  subjects: { id: string; name: string }[];
  teacherProfileId: string;
  classId: string;
}) {
  const [showForm, setShowForm] = useState(false);

  return (
    <Card className="border border-slate-200/80 dark:border-slate-800/80 hover:border-primary-500/30 dark:hover:border-primary-500/30 transition-all duration-300">
      <CardContent className="p-6 space-y-4">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 font-bold flex items-center justify-center border border-slate-100 dark:border-slate-800/80">
              <User className="w-5 h-5 text-indigo-500" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{student.user.name}</h3>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">کد ملی / نام کاربری: {student.user.username}</p>
            </div>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            variant={showForm ? 'outline' : 'primary'}
            size="sm"
            className="h-8 text-xs font-bold rounded-lg"
          >
            {showForm ? 'بستن' : (
              <span className="flex items-center gap-1">
                <Plus className="w-3.5 h-3.5" />
                <span>ثبت نمره</span>
              </span>
            )}
          </Button>
        </div>

        {/* Dynamic Expandable Grade Form */}
        <AnimatePresence>
          {showForm && (
            <GradeForm
              studentProfileId={student.id}
              subjects={subjects}
              teacherProfileId={teacherProfileId}
              classId={classId}
              onClose={() => setShowForm(false)}
            />
          )}
        </AnimatePresence>

        {/* Grades History */}
        {student.grades.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/50">
            <h4 className="text-xs font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1.5 mb-3">
              <Award className="w-4 h-4 text-emerald-500" />
              <span>آخرین نمرات ثبت شده:</span>
            </h4>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {student.grades.map(grade => (
                <div 
                  key={grade.id} 
                  className="text-xs flex justify-between items-center bg-slate-50 dark:bg-slate-900/50 px-3.5 py-2.5 rounded-xl border border-slate-200/30 dark:border-slate-800/30 transition-colors"
                >
                  <div className="space-y-1 text-right">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-700 dark:text-slate-300">{grade.subject.name}</span>
                      <span className="text-slate-300 dark:text-slate-700">|</span>
                      <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-xs bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                        {grade.score}
                      </span>
                    </div>
                    {grade.comment && (
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium italic">
                        « {grade.comment} »
                      </p>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                    {new Date(grade.date).toLocaleDateString('fa-IR')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
