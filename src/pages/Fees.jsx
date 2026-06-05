import React from 'react';
import { DollarSign, Download } from 'lucide-react';

export const Fees = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Fee Management</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-lg mb-4">Fee Summary</h3>
          <div className="space-y-3"><div className="flex justify-between"><span>Total Collected</span><span className="font-bold">₦12,450,000</span></div><div className="flex justify-between"><span>Outstanding</span><span className="text-red-600">₦2,300,000</span></div><div className="w-full bg-gray-200 rounded-full h-2 mt-2"><div className="bg-green-500 h-2 rounded-full" style={{ width: '84%' }}></div></div></div>
          <button className="mt-6 w-full bg-primary-600 text-white py-2 rounded-lg"><DollarSign className="inline w-4 h-4 mr-1" /> Record Payment</button>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-lg mb-4">Recent Transactions</h3>
          <ul className="space-y-2 text-sm"><li className="flex justify-between"><span>Chidi Okonkwo</span><span>₦150,000</span><span className="text-green-600">Paid</span></li><li className="flex justify-between"><span>Adaobi Nwachukwu</span><span>₦150,000</span><span className="text-green-600">Paid</span></li></ul>
          <button className="mt-4 text-primary-600 text-sm"><Download className="inline w-4 h-4" /> Export Report</button>
        </div>
      </div>
    </div>
  );
};