'use client';

import { useState } from 'react';
import { GradeForm } from './GradeForm';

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
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{student.user.name}</h3>
          <p className="text-sm text-gray-500">کد دانش‌آموزی: {student.user.username}</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="text-sm bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors font-medium"
        >
          {showForm ? 'بستن' : 'ثبت نمره'}
        </button>
      </div>

      {showForm && (
        <GradeForm
          studentProfileId={student.id}
          subjects={subjects}
          teacherProfileId={teacherProfileId}
          classId={classId}
          onClose={() => setShowForm(false)}
        />
      )}

      {student.grades.length > 0 && (
        <div className="mt-4">
          <h4 className="text-sm font-bold text-gray-700 mb-2">نمرات اخیر:</h4>
          <div className="space-y-2">
            {student.grades.map(grade => (
              <div key={grade.id} className="text-sm flex justify-between items-center bg-gray-50 px-3 py-2 rounded">
                <div>
                  <span className="font-medium">{grade.subject.name}:</span>
                  <span className="mr-2 font-bold text-blue-600">{grade.score}</span>
                  {grade.comment && <span className="mr-2 text-gray-500 text-xs">({grade.comment})</span>}
                </div>
                <span className="text-xs text-gray-400">
                  {new Date(grade.date).toLocaleDateString('fa-IR')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
