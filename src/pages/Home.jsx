import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=500&fit=crop",
    title: "A Nurturing Environment",
    subtitle: "Where every child feels valued and supported"
  },
 {
  image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=500&fit=crop",
  title: "Individualised Learning",
  subtitle: "Students progress at their own pace – no one is left behind"
},
  {
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&h=500&fit=crop",
    title: "Character & Values",
    subtitle: "Building integrity, discipline, and faith"
  },
  {
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=500&fit=crop",
    title: "Enroll Today",
    subtitle: "Limited spaces – secure your child's future"
  }
];

export const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white">
      {/* Captivating intro text above carousel */}
      <div className="max-w-5xl mx-auto px-6 pt-12 pb-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
          Sulazi Academy – Where Excellence Meets Character
        </h1>
        <p className="text-lg text-gray-700 mb-2">
          Located in the heart of Durumi, Area 1, Abuja, we offer a safe, nurturing, and academically rigorous environment.
        </p>
        <p className="text-gray-600">
          Our ACE curriculum ensures your child learns at their own pace, builds strong moral values, and develops critical thinking skills.
        </p>
      </div>

      {/* Carousel – smaller height */}
      <div className="relative max-w-5xl mx-auto px-6">
        <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-xl">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="absolute inset-0 bg-black/30 z-10"></div>
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center text-white px-4">
                <h2 className="text-3xl md:text-4xl font-bold mb-3">{slide.title}</h2>
                <p className="text-base md:text-lg max-w-lg">{slide.subtitle}</p>
              </div>
            </div>
          ))}

          {/* Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 bg-black/30 hover:bg-black/50 rounded-full p-2 text-white"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 bg-black/30 hover:bg-black/50 rounded-full p-2 text-white"
          >
            <ChevronRight size={28} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-30">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition ${
                  idx === currentIndex ? 'bg-green-500 scale-125' : 'bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Benefits section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-green-800 mb-10">Why Choose Sulazi Academy?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📚</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Self‑Paced Learning</h3>
            <p className="text-gray-600">No child is rushed or left behind. Each student progresses at their optimal speed.</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">❤️</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Character First</h3>
            <p className="text-gray-600">Biblical principles integrated into every subject – building integrity and discipline.</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🏫</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Safe & Supportive</h3>
            <p className="text-gray-600">A secure, caring environment where every child is known and valued.</p>
          </div>
        </div>
        <div className="text-center mt-12">
          <Link to="/contact" className="bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700 transition">
            Enroll Your Child Now
          </Link>
        </div>
      </div>
    </div>
  );
};