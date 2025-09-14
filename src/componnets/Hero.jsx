import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, Film } from 'lucide-react';

const FilmHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80"
          alt="Cinema"
          className="w-full h-full object-cover brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/90"></div>
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          className="text-4xl md:text-6xl font-bold leading-tight mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Discover the Magic of Movies
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Dive into a world of blockbusters, indie films, and timeless classics. Watch trailers, explore reviews, and stream your favorite films—all in one place.
        </motion.p>

        <motion.div
          className="flex justify-center gap-4 flex-wrap"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <a
            href="#trailers"
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg text-white text-lg font-semibold transition transform hover:scale-105"
          >
            <PlayCircle size={20} />
            Watch Trailers
          </a>
          <a
            href="#movies"
            className="flex items-center gap-2 border border-white px-6 py-3 rounded-lg text-white text-lg font-semibold transition transform hover:scale-105 hover:border-red-600"
          >
            <Film size={20} />
            Browse Movies
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FilmHero;
