import React from 'react';
import { motion } from 'framer-motion';

export const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold text-green-800 mb-6">About Sulazi Academy</motion.h1>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="space-y-4 text-gray-700">
        <p>Sulazi Academy is a private Christian school located in Durumi, Area 1, Abuja, Nigeria. We are committed to providing a holistic education that nurtures the mind, body, and spirit.</p>
        <p>We follow the <strong>Accelerated Christian Education (ACE) curriculum</strong>, a self‑paced, individualised learning system that has been used in over 6,000 schools worldwide. Our students develop critical thinking, character, and a love for learning.</p>
        <p>Our campus is safe, conducive, and equipped with modern learning resources. We believe every child is uniquely created and deserves an education tailored to their pace and potential.</p>
        <p>Come visit us – we welcome you to experience the difference.</p>
      </motion.div>
    </div>
  );
};