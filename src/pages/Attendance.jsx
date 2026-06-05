import React from 'react';
import { students } from '../data/mockData';

export const Attendance = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Attendance Records</h2>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50"><tr><th className="p-3 text-left">Student</th><th className="p-3 text-left">Class</th><th className="p-3 text-left">Today</th><th className="p-3 text-left">This Week</th><th className="p-3 text-left">Overall %</th></tr></thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id} className="border-t">
                <td className="p-3 font-medium">{s.name}</td><td>{s.class}</td><td><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">Present</span></td><td>4/5 days</td><td>{s.attendance}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};