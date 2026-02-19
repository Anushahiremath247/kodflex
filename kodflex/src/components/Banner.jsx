import React from 'react';
import { Play, Info } from 'lucide-react';

const Banner = ({ movie }) => {
  if (!movie) return null;

  return (
    <div className="relative h-[85vh]">
      <div className="absolute inset-0">
        <img
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>
      
      <div className="relative z-10 h-full flex items-end pb-20">
        <div className="px-4 md:px-16 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
            {movie.title}
          </h1>
          
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-green-400 font-semibold text-lg border border-green-400 px-2 py-1">
              {Math.round(movie.vote_average * 10)}% Match
            </span>
            <span className="text-white border border-white/50 px-2 py-1 text-sm">
              {new Date(movie.release_date).getFullYear()}
            </span>
            <span className="text-white text-sm border border-white/50 px-2 py-1">
              {Math.floor(Math.random() * 60) + 90} min
            </span>
          </div>
          
          <p className="text-white text-lg mb-6 max-w-2xl line-clamp-3">
            {movie.overview}
          </p>
          
          <div className="flex space-x-4">
            <button className="bg-white text-black px-8 py-3 rounded-md flex items-center space-x-2 hover:bg-gray-300 transition-all duration-200 font-semibold text-lg transform hover:scale-105">
              <Play className="w-5 h-5" />
              <span>Play</span>
            </button>
            <button className="bg-gray-500/80 text-white px-8 py-3 rounded-md flex items-center space-x-2 hover:bg-gray-400/80 transition-all duration-200 font-semibold text-lg transform hover:scale-105">
              <Info className="w-5 h-5" />
              <span>More Info</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
