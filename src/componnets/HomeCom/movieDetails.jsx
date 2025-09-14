import React from 'react';
import { useLocation, useParams } from 'react-router-dom';

function MovieDetails() {
  const { title } = useParams();
  const location = useLocation();
  const movie = location.state?.movie;

  if (!movie) {
    return (
      <div className="text-white p-10 bg-black min-h-screen">
        <h1 className="text-3xl font-bold mb-4">Movie Not Found</h1>
        <p>Movie details are unavailable. Please go back to the homepage and try again.</p>
      </div>
    );
  }

  return (
    <div className="text-white p-10 bg-black min-h-screen flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-6">{movie.title}</h1>
      <img src={movie.image} alt={movie.title} className="w-80 h-[500px] object-cover rounded-lg mb-4" />
      <p className="text-yellow-400 text-xl">⭐ {movie.rating}/10</p>
    </div>
  );
}

export default MovieDetails;
