import React from 'react';
import { motion } from 'framer-motion';

export const Curriculum = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold text-green-800 mb-6">ACE Curriculum</motion.h1>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="space-y-6">
        <div><h2 className="text-2xl font-semibold text-green-700">What is ACE?</h2><p>Accelerated Christian Education (ACE) is a self‑paced, Bible‑based curriculum used in over 145 countries. Students work through PACEs (Packets of Accelerated Christian Education) – individual booklets for each subject and grade level.</p></div>
        <div><h2 className="text-2xl font-semibold text-green-700">Core Subjects</h2><ul className="list-disc pl-5"><li>Mathematics</li><li>English</li><li>Science</li><li>Social Studies / Literature</li></ul></div>
        <div><h2 className="text-2xl font-semibold text-green-700">How It Works</h2><p>Students take diagnostic tests to determine their level, then proceed through PACEs at their own pace. Each PACE includes check‑ups and a final test. Progress is tracked individually by trained supervisors.</p></div>
        <div><h2 className="text-2xl font-semibold text-green-700">Character Development</h2><p>Each PACE integrates biblical principles and character traits such as honesty, diligence, and responsibility – preparing students for life beyond academics.</p></div>
      </motion.div>
    </div>
  );
};