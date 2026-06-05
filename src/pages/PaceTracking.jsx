import React from 'react';
import { students } from '../data/mockData';

export const PaceTracking = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">PACE Progress Tracking</h2>
      <div className="grid gap-4">
        {students.map(s => (
          <div key={s.id} className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex justify-between items-center flex-wrap gap-2">
              <div><h3 className="font-semibold">{s.name}</h3><p className="text-sm text-gray-500">{s.class}</p></div>
              <div className="text-right"><p className="text-sm">Current PACE</p><p className="font-medium">{s.paceLevel}</p></div>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-sm mb-1"><span>Progress</span><span>{s.completion}%</span></div>
              <div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-primary-500 h-2 rounded-full" style={{ width: `${s.completion}%` }}></div></div>
              <div className="mt-2 text-xs text-gray-400">Last PACE completed: PACE 1055 (2 weeks ago)</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};