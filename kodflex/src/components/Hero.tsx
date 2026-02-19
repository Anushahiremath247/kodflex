import React from 'react';
import { Play, Info } from 'lucide-react';

interface Movie {
  id: number;
  title: string;
  poster_path?: string;
  backdrop_path?: string;
  overview?: string;
  vote_average?: number;
  release_date?: string;
  genre_ids?: number[];
}

interface HeroProps {
  movie: Movie;
  onPlay: () => void;
  onMoreInfo: () => void;
}

const Hero: React.FC<HeroProps> = ({ movie, onPlay, onMoreInfo }) => {
  const getTMDBImageUrl = (path?: string, size: string = 'original') => {
    if (!path) return 'https://via.placeholder.com/1920x1080/141414/ffffff?text=No+Back+Image';
    return `https://image.tmdb.org/t/p/${size}${path}`;
  };

  if (!movie) return null;

  return (
    <div className="relative h-[85vh]">
      <div className="absolute inset-0">
        <img
          src={getTMDBImageUrl(movie.backdrop_path, 'original')}
          alt={movie.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/1920x1080/141414/ffffff?text=No+Back+Image';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>
      
      <div className="relative z-10 h-full flex items-end pb-20">
        <div className="px-4 md:px-16 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
            {movie.title || 'Unknown Title'}
          </h1>
          
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-green-400 font-semibold text-lg border border-green-400 px-2 py-1">
              {movie.vote_average ? `${Math.round(movie.vote_average * 10)}% Match` : 'N/A'}
            </span>
            <span className="text-white border border-white/50 px-2 py-1 text-sm">
              {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
            </span>
            <span className="text-white text-sm border border-white/50 px-2 py-1">
              {Math.floor(Math.random() * 60) + 90} min
            </span>
          </div>
          
          <p className="text-white text-lg mb-6 max-w-2xl line-clamp-3">
            {movie.overview || 'No description available.'}
          </p>
          
          <div className="flex space-x-4">
            <button 
              onClick={onPlay}
              className="bg-white text-black px-8 py-3 rounded-md flex items-center space-x-2 hover:bg-gray-300 transition-all duration-200 font-semibold text-lg transform hover:scale-105"
            >
              <Play className="w-5 h-5" />
              <span>Play</span>
            </button>
            <button 
              onClick={onMoreInfo}
              className="bg-gray-500/80 text-white px-8 py-3 rounded-md flex items-center space-x-2 hover:bg-gray-400/80 transition-all duration-200 font-semibold text-lg transform hover:scale-105"
            >
              <Info className="w-5 h-5" />
              <span>More Info</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
