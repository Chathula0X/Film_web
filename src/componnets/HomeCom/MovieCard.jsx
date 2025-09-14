import React from 'react';
import { Link } from 'react-router-dom';

function MovieCardGrid() {
  const movies = [
    {
      title: 'Inception',
      image: 'https://cdn11.bigcommerce.com/s-ydriczk/images/stencil/1500x1500/products/90301/98769/the-creator-original-movie-poster-one-sheet-final-style-buy-now-at-starstills__81077.1697644483.jpg?c=2',
      rating: 8.8,
    },
    {
      title: 'Interstellar',
      image: 'https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_UF1000,1000_QL80_.jpg',
      rating: 8.6,
    },
    {
      title: 'Joker',
      image: 'https://www.joblo.com/wp-content/uploads/2025/01/until-dawn-1-400x600.jpg',
      rating: 8.4,
    },
    {
      title: 'The Dark Knight',
      image: 'https://www.bestmovieposters.co.uk/wp-content/uploads/2019/01/inCmCRl_.jpeg',
      rating: 9.0,
    },
    {
      title: 'Avengers: Endgame',
      image: 'https://images.atomtickets.com/image/upload/w_520,h_780,q_auto/v1742566767/ingestion-images-archive-prod/archive/1742566767068_343735_cops_0.jpg',
      rating: 8.4,
    },
    {
      title: 'Inception 2',
      image: 'https://caitlinreidy95.wordpress.com/wp-content/uploads/2014/03/empire_cover5.jpg',
      rating: 8.6,
    },
  ];

  return (
    <div className="bg-black min-h-screen px-6 py-10">
      <h2 className="text-white text-3xl font-bold mb-6 text-center">Recommended</h2>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 place-items-center">
        {movies.map((movie, idx) => (
          <Link
            to={`/movies/${encodeURIComponent(movie.title)}`}
            state={{ movie }}
            key={idx}
            className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-300 w-56"
          >
            <img
              src={movie.image}
              alt={movie.title}
              className="h-80 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="text-white font-semibold text-lg truncate">{movie.title}</h3>
              <p className="text-yellow-400 text-sm mt-1">⭐ {movie.rating}/10</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MovieCardGrid;
