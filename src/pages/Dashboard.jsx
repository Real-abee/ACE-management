import React from 'react';
import { stats, recentActivities } from '../data/mockData';
import { Users, School, BookCheck, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-${color}">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <p className="text-2xl font-bold mt-1">{value}</p>
      </div>
      <Icon className={`w-8 h-8 text-${color}`} />
    </div>
  </div>
);

export const Dashboard = () => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Students" value={stats.totalStudents} icon={Users} color="primary-500" />
        <StatCard title="Staff Members" value={stats.totalStaff} icon={School} color="blue-500" />
        <StatCard title="PACEs Completed" value={stats.totalPacesCompleted} icon={BookCheck} color="green-500" />
        <StatCard title="Avg Attendance" value={`${stats.averageAttendance}%`} icon={TrendingUp} color="orange-500" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-lg mb-4">Recent Activities</h3>
          <ul className="space-y-3">
            {recentActivities.map(act => (
              <li key={act.id} className="flex justify-between items-center border-b pb-2">
                <span><span className="font-medium">{act.user}</span> {act.action}</span>
                <span className="text-sm text-gray-400">{act.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-lg mb-4">ACE Curriculum Overview</h3>
          <p className="text-gray-600 mb-4">Self‑paced, individualised learning with character building.</p>
          <div className="space-y-2">
            <div className="flex justify-between"><span>Mathematics PACEs</span><span className="font-medium">45 completed</span></div>
            <div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-primary-500 h-2 rounded-full" style={{ width: '68%' }}></div></div>
            <div className="flex justify-between"><span>English PACEs</span><span className="font-medium">38 completed</span></div>
            <div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-primary-500 h-2 rounded-full" style={{ width: '62%' }}></div></div>
          </div>
        </div>
      </div>
    </div>
  );
};