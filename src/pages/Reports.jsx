import React from 'react';
import { FileText, Download } from 'lucide-react';

export const Reports = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Reports & Analytics</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6"><FileText className="w-8 h-8 text-primary-600 mb-3" /><h3 className="font-semibold">Student Progress Report</h3><p className="text-sm text-gray-500 mt-1">Individual PACE completion and grades</p><button className="mt-4 text-primary-600"><Download className="inline w-4 h-4" /> Download</button></div>
        <div className="bg-white rounded-xl shadow-sm p-6"><FileText className="w-8 h-8 text-primary-600 mb-3" /><h3 className="font-semibold">Financial Summary</h3><p className="text-sm text-gray-500 mt-1">Fee collection and outstanding</p><button className="mt-4 text-primary-600"><Download className="inline w-4 h-4" /> Download</button></div>
      </div>
    </div>
  );
};