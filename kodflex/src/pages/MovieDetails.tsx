import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Star, Calendar, Clock, Globe, Plus, Check } from 'lucide-react';
import { tmdbApi, type MovieDetails as MovieDetailsType } from '../services/tmdbApi';

const MovieDetails: React.FC = () => {
  const { movieId } = useParams<{ movieId: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<MovieDetailsType | null>(null);
  const [similarMovies, setSimilarMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isInMyList, setIsInMyList] = useState(false);

  useEffect(() => {
    if (movieId) {
      loadMovieDetails(parseInt(movieId));
    }
  }, [movieId]);

  const loadMovieDetails = async (id: number) => {
    try {
      setLoading(true);
      const [movieData, similarData] = await Promise.all([
        tmdbApi.getMovieDetails(id),
        tmdbApi.getSimilarMovies(id)
      ]);
      
      setMovie(movieData);
      setSimilarMovies(similarData);
    } catch (error) {
      setError('Failed to load movie details');
      console.error('Error loading movie details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayTrailer = () => {
    if (movie?.videos?.results && movie.videos.results.length > 0) {
      const trailer = movie.videos.results.find((video: any) => video.type === 'Trailer' && video.site === 'YouTube');
      if (trailer) {
        window.open(`https://www.youtube.com/watch?v=${trailer.key}`, '_blank');
      }
    }
  };

  const toggleMyList = () => {
    setIsInMyList(!isInMyList);
    // TODO: Implement actual list functionality
  };

  const formatRuntime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading movie details...</p>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 text-lg mb-4">{error || 'Movie not found'}</p>
          <button
            onClick={() => navigate('/')}
            className="bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Backdrop */}
      <div className="relative h-96 md:h-[500px]">
        <div className="absolute inset-0">
          <img
            src={tmdbApi.getImageUrl(movie.backdrop_path, 'original')}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        </div>
        
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="absolute top-4 left-4 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors flex items-center space-x-2"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
      </div>

      {/* Movie Info */}
      <div className="relative px-4 md:px-16 -mt-32">
        <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-8">
          {/* Poster */}
          <div className="flex-shrink-0">
            <img
              src={tmdbApi.getImageUrl(movie.poster_path, 'w342')}
              alt={movie.title}
              className="w-48 md:w-64 rounded-lg shadow-2xl"
            />
          </div>

          {/* Details */}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{movie.title}</h1>
            
            {movie.tagline && (
              <p className="text-gray-400 text-lg italic mb-4">{movie.tagline}</p>
            )}

            {/* Metadata */}
            <div className="flex flex-wrap items-center space-x-4 mb-6">
              <div className="flex items-center space-x-1 text-green-400">
                <Star className="w-5 h-5 fill-current" />
                <span className="font-semibold">{movie.vote_average.toFixed(1)}</span>
              </div>
              
              <span className="text-gray-400">•</span>
              
              <div className="flex items-center space-x-1 text-gray-300">
                <Calendar className="w-4 h-4" />
                <span>{new Date(movie.release_date).getFullYear()}</span>
              </div>
              
              <span className="text-gray-400">•</span>
              
              <div className="flex items-center space-x-1 text-gray-300">
                <Clock className="w-4 h-4" />
                <span>{formatRuntime(movie.runtime)}</span>
              </div>
              
              <span className="text-gray-400">•</span>
              
              <div className="flex items-center space-x-1 text-gray-300">
                <Globe className="w-4 h-4" />
                <span>{movie.original_language.toUpperCase()}</span>
              </div>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genres.map((genre: any) => (
                <span
                  key={genre.id}
                  className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 mb-8">
              <button
                onClick={handlePlayTrailer}
                className="bg-white text-black px-8 py-3 rounded-md flex items-center space-x-2 hover:bg-gray-200 transition-colors font-medium"
              >
                <Play className="w-5 h-5" />
                <span>Play Trailer</span>
              </button>
              
              <button
                onClick={toggleMyList}
                className="bg-gray-500/80 text-white px-8 py-3 rounded-md flex items-center space-x-2 hover:bg-gray-400/80 transition-colors font-medium"
              >
                {isInMyList ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>In My List</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5" />
                    <span>Add to List</span>
                  </>
                )}
              </button>
            </div>

            {/* Overview */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-3">Overview</h2>
              <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
            </div>

            {/* Production Companies */}
            {movie.production_companies.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-3">Production Companies</h3>
                <div className="flex flex-wrap gap-4">
                  {movie.production_companies.map((company: any) => (
                    <div key={company.id} className="flex items-center space-x-2">
                      {company.logo_path && (
                        <img
                          src={tmdbApi.getImageUrl(company.logo_path, 'w92')}
                          alt={company.name}
                          className="w-8 h-8 object-contain"
                        />
                      )}
                      <span className="text-gray-300">{company.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Status */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-white mb-2">Status</h3>
              <p className="text-gray-300">{movie.status}</p>
            </div>
          </div>
        </div>

        {/* Similar Movies */}
        {similarMovies.length > 0 && (
          <div className="mt-12 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">Similar Movies</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {similarMovies.map(similarMovie => (
                <div
                  key={similarMovie.id}
                  onClick={() => navigate(`/movie/${similarMovie.id}`)}
                  className="cursor-pointer transform transition-all duration-300 hover:scale-105"
                >
                  <img
                    src={tmdbApi.getImageUrl(similarMovie.poster_path, 'w185')}
                    alt={similarMovie.title}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <h3 className="text-white text-sm mt-2 line-clamp-2">{similarMovie.title}</h3>
                  <div className="flex items-center space-x-1 text-xs text-gray-400">
                    <Star className="w-3 h-3 fill-current" />
                    <span>{similarMovie.vote_average.toFixed(1)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
