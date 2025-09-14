import React from 'react';
import { motion } from 'framer-motion';

const movieCovers = [
  'https://i.pinimg.com/736x/5e/fa/63/5efa63b54ff96796a20db50004fddd86.jpg',
  'https://cdn11.bigcommerce.com/s-ydriczk/images/stencil/1500x1500/products/90301/98769/the-creator-original-movie-poster-one-sheet-final-style-buy-now-at-starstills__81077.1697644483.jpg?c=2',
  'https://compote.slate.com/images/77440fdf-a599-4fd1-90fc-cc619aa7419d.jpg?crop=590%2C885%2Cx0%2Cy0',
  'https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_UF1000,1000_QL80_.jpg',
  'https://www.bestmovieposters.co.uk/wp-content/uploads/2019/01/inCmCRl_.jpeg',
  'https://www.joblo.com/wp-content/uploads/2025/01/until-dawn-1-400x600.jpg',
  'https://images.atomtickets.com/image/upload/w_520,h_780,q_auto/v1742566767/ingestion-images-archive-prod/archive/1742566767068_343735_cops_0.jpg',
  'https://cdn.moviefone.com/admin-uploads/posters/the-legend-of-ochi-movie-poster_1742949351.jpg?d=360x540&q=50',
  'https://caitlinreidy95.wordpress.com/wp-content/uploads/2014/03/empire_cover5.jpg',
  'https://design-assets.adobeprojectm.com/content/download/express/public/urn:aaid:sc:VA6C2:e6ed59e2-bae6-5e67-a971-31c92458e8e3/component?assetType=TEMPLATE&etag=d411d957ee884a7a8f3a7071a4ee2a71&revision=4c3b5e42-3eab-404a-82db-04f28ebf6eb2&component_id=beb39f0d-335a-4a52-ac8f-0a9d4c72f82a',
  'https://preview.redd.it/whats-your-favorite-movie-poster-by-color-day-4-green-v0-ohq944g3xkub1.jpeg?width=230&format=pjpg&auto=webp&s=cdb7ae52165edefb5013b601fb3c901a4b66435e',
];

function PhotoMotion() {
  // Double the array for seamless scrolling
  const duplicatedCovers = [...movieCovers, ...movieCovers];

  return (
    <div className="bg-black py-12 overflow-hidden relative">
      <h2 className="text-white text-3xl font-bold text-center mb-10">
        Now Streaming
      </h2>

      <div className="overflow-hidden">
        <motion.div
          className="flex flex-nowrap gap-6 px-6"
          initial={{ x: 0 }}
          animate={{ x: '-100%' }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: 'linear',
          }}
        >
          {duplicatedCovers.map((src, index) => (
            <motion.img
              key={index}
              src={src}
              alt={`Movie ${index + 1}`}
              className="h-72 w-auto rounded-xl shadow-lg flex-shrink-0 hover:scale-105 transition-transform"
              whileHover={{ scale: 1.1 }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default PhotoMotion;
