import React from 'react';
import { students } from '../data/mockData';
import { Search, MoreVertical } from 'lucide-react';

export const Students = () => {
  return (
    <div>
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold">Student Management</h2>
        <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition">+ Enroll New Student</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b flex items-center gap-2">
          <Search className="w-5 h-5 text-gray-400" />
          <input type="text" placeholder="Search students..." className="flex-1 outline-none" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr><th className="p-3 text-left">Name</th><th className="p-3 text-left">Class</th><th className="p-3 text-left">Current PACE</th><th className="p-3 text-left">Completion</th><th className="p-3 text-left">Attendance</th><th className="p-3"></th></tr>
            </thead>
            <tbody>
              {students.map(s => (
                <tr key={s.id} className="border-t hover:bg-gray-50">
                  <td className="p-3 font-medium">{s.name}</td>
                  <td className="p-3">{s.class}</td>
                  <td className="p-3">{s.paceLevel}</td>
                  <td className="p-3"><div className="w-24 bg-gray-200 rounded-full h-2"><div className="bg-primary-500 h-2 rounded-full" style={{ width: `${s.completion}%` }}></div></div></td>
                  <td className="p-3">{s.attendance}%</td>
                  <td className="p-3"><MoreVertical className="w-4 h-4 text-gray-400 cursor-pointer" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};