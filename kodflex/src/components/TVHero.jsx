import React from 'react';
import { Play, Info } from 'lucide-react';

const TVHero = ({ show, onPlay, onMoreInfo }) => {
  if (!show) return null;

  return (
    <div className="relative h-[85vh]">
      <div className="absolute inset-0">
        <img
          src={show.image?.original || 'https://via.placeholder.com/1920x1080/141414/ffffff?text=No+Back+Image'}
          alt={show.name}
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
            {show.name}
          </h1>
          
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-green-400 font-semibold text-lg border border-green-400 px-2 py-1">
              {show.rating ? `${Math.round(show.rating.average * 10)}% Match` : 'N/A'}
            </span>
            <span className="text-white border border-white/50 px-2 py-1 text-sm">
              {show.status}
            </span>
            <span className="text-white text-sm border border-white/50 px-2 py-1">
              {show.premiered ? new Date(show.premiered).getFullYear() : 'N/A'}
            </span>
            <span className="text-white text-sm border border-white/50 px-2 py-1">
              {show.genres?.slice(0, 2).join(', ') || 'N/A'}
            </span>
          </div>
          
          <p className="text-white text-lg mb-6 max-w-2xl line-clamp-3">
            {show.summary || 'No description available.'}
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

export default TVHero;
