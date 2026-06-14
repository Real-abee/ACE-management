import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Button } from '../components/ui/Button';

export const Contact = () => {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const onSubmit = (data) => {
    alert("Message sent! (Demo)");
    console.log(data);
  };
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold text-center text-green-800 mb-12">Contact Us</motion.h1>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-white p-8 rounded-2xl shadow-md">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <input {...register("name")} placeholder="Your name" className="w-full p-3 border rounded-lg" required />
            <input {...register("email")} type="email" placeholder="Email" className="w-full p-3 border rounded-lg" required />
            <textarea {...register("message")} rows="4" placeholder="Message" className="w-full p-3 border rounded-lg"></textarea>
            <Button type="submit" variant="primary" disabled={isSubmitting} className="w-full">{isSubmitting ? "Sending..." : "Send Message"}</Button>
          </form>
        </div>
        <div className="space-y-6">
          <div className="flex items-start gap-3"><MapPin className="w-5 h-5 text-green-600 mt-1" /><div><h3 className="font-semibold">Address</h3><p>Durumi, Area 1, Abuja, Nigeria</p></div></div>
          <div className="flex items-start gap-3"><Phone className="w-5 h-5 text-green-600 mt-1" /><div><h3 className="font-semibold">Phone</h3><p>+234 701 460 4466</p></div></div>
          <div className="flex items-start gap-3"><Mail className="w-5 h-5 text-green-600 mt-1" /><div><h3 className="font-semibold">Email</h3><p>info@sulaziacademy.edu.ng</p></div></div>
        </div>
      </div>
    </div>
  );
};