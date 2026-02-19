import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Info } from 'lucide-react';

const Row = ({ title, movies }) => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (rowRef.current) {
      const scrollAmount = 300;
      const newPosition = direction === 'left' 
        ? scrollPosition - scrollAmount 
        : scrollPosition + scrollAmount;
      
      rowRef.current.scrollTo({
        left: newPosition,
        behavior: 'smooth'
      });
      
      setScrollPosition(newPosition);
    }
  };

  const canScrollLeft = scrollPosition > 0;
  const canScrollRight = rowRef.current ? 
    scrollPosition < rowRef.current.scrollWidth - rowRef.current.clientWidth : 
    false;

  return (
    <div className="mb-8">
      <h2 className="text-white text-xl md:text-2xl font-semibold mb-4 px-4">{title}</h2>
      
      <div className="relative group">
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/70 hover:bg-black text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
        
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-black/70 hover:bg-black text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}

        <div
          ref={rowRef}
          className="flex space-x-2 overflow-x-hidden scrollbar-hide px-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="flex-none relative group/movie cursor-pointer transform transition-all duration-300 hover:scale-105 hover:z-20"
            >
              <div className="relative">
                <img
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  alt={movie.title}
                  className="w-36 md:w-44 h-52 md:h-64 object-cover rounded-md transition-all duration-300"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x450/141414/ffffff?text=No+Image';
                  }}
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-0 group-hover/movie:opacity-100 transition-opacity duration-300 rounded-md">
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <div className="flex space-x-2 mb-2">
                      <button className="bg-white/90 text-black px-3 py-1 rounded-md flex items-center space-x-1 hover:bg-white transition-all duration-200 transform hover:scale-105">
                        <Play className="w-3 h-3" />
                        <span className="text-xs font-medium">Play</span>
                      </button>
                      <button className="bg-gray-500/80 text-white px-3 py-1 rounded-md flex items-center space-x-1 hover:bg-gray-400/80 transition-all duration-200 transform hover:scale-105">
                        <Info className="w-3 h-3" />
                        <span className="text-xs font-medium">Info</span>
                      </button>
                    </div>
                    <h3 className="text-white text-xs md:text-sm font-medium line-clamp-2 mb-1">{movie.title}</h3>
                    <div className="flex items-center space-x-2 text-xs text-gray-300">
                      <span className="text-green-400">{movie.vote_average.toFixed(1)}</span>
                      <span>•</span>
                      <span>{new Date(movie.release_date).getFullYear()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Row;
