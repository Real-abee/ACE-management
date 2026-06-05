import React from 'react';
import { Send } from 'lucide-react';

export const Communication = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">School Announcements</h2>
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <textarea placeholder="Write an announcement..." rows="3" className="w-full border rounded-lg p-3"></textarea>
        <button className="mt-3 bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"><Send className="w-4 h-4" /> Send to All</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold mb-3">Recent Notices</h3>
        <ul className="space-y-3"><li className="border-b pb-2"><p className="font-medium">Parent-Teacher Meeting</p><p className="text-sm text-gray-500">Saturday, June 15, 2024</p></li><li className="border-b pb-2"><p className="font-medium">PACE Completion Awards</p><p className="text-sm text-gray-500">Friday, June 20, 2024</p></li></ul>
      </div>
    </div>
  );
};