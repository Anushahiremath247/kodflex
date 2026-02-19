import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import Row from '../components/Row';

const Home = ({ user, onLogout }) => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [bannerMovie, setBannerMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
  const BASE_URL = 'https://api.themoviedb.org/3';

  console.log('🔑 API Key:', API_KEY ? 'Found' : 'Missing');

  const fetchMovies = async (endpoint) => {
    try {
      console.log(`📡 Fetching: ${BASE_URL}${endpoint}`);
      const response = await fetch(`${BASE_URL}${endpoint}?api_key=${API_KEY}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log(`✅ Success: ${endpoint}`, data.results?.length || 0, 'movies');
      return data.results || [];
    } catch (error) {
      console.error(`❌ Error fetching ${endpoint}:`, error);
      throw error;
    }
  };

  const loadMovies = async () => {
    console.log('🎬 Starting to load movies...');
    setLoading(true);
    setError('');

    try {
      if (!API_KEY) {
        throw new Error('TMDB API key is missing. Please check your environment variables.');
      }

      const [trending, popular, topRated] = await Promise.all([
        fetchMovies('/trending/movie/week'),
        fetchMovies('/movie/popular'),
        fetchMovies('/movie/top_rated')
      ]);

      setTrendingMovies(trending);
      setPopularMovies(popular);
      setTopRatedMovies(topRated);

      // Set banner movie from trending
      if (trending.length > 0) {
        const randomIndex = Math.floor(Math.random() * Math.min(5, trending.length));
        setBannerMovie(trending[randomIndex]);
        console.log('🎯 Banner movie set:', trending[randomIndex].title);
      }

      console.log('🎉 All movies loaded successfully!');
    } catch (error) {
      console.error('❌ Error loading movies:', error);
      setError(error.message);
      
      // Fallback data
      const fallbackMovies = [
        {
          id: 1,
          title: "The Shawshank Redemption",
          poster_path: "/q6y0Go1tsGEsmt6OrOJ01Tdc.jpg",
          backdrop_path: "/xBogvP1FpGdXuVYhVt9l1.jpg",
          overview: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
          vote_average: 9.3,
          release_date: "1994-09-23"
        },
        {
          id: 2,
          title: "The Godfather",
          poster_path: "/3bhkrj58Vtu7enYf4tdy9eF0n.jpg",
          backdrop_path: "/nmYWzXlJsuJ7RVx3i8hJp3A.jpg",
          overview: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
          vote_average: 9.2,
          release_date: "1972-03-24"
        },
        {
          id: 3,
          title: "The Dark Knight",
          poster_path: "/qJ2tW6VPjJ8wZ6dBD1a49M9.jpg",
          backdrop_path: "/hbn46fC2ml1qJG4sXa3N8Yd.jpg",
          overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
          vote_average: 9.0,
          release_date: "2008-07-18"
        }
      ];

      setTrendingMovies(fallbackMovies);
      setPopularMovies(fallbackMovies);
      setTopRatedMovies(fallbackMovies);
      setBannerMovie(fallbackMovies[0]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    console.log('🔍 Searching for:', query);
    setIsSearching(true);
    setSearchResults([]);

    try {
      if (!API_KEY) {
        throw new Error('TMDB API key is missing.');
      }

      const results = await fetchMovies(`/search/movie?query=${encodeURIComponent(query)}`);
      setSearchResults(results);
      console.log(`🔍 Search results: ${results.length} movies found`);
    } catch (error) {
      console.error('❌ Search error:', error);
      setError(error.message);
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    loadMovies();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading amazing content...</p>
        </div>
      </div>
    );
  }

  if (error && !bannerMovie) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="bg-red-600/20 border border-red-600/50 rounded-lg p-6 mb-6">
            <h2 className="text-red-500 text-xl font-semibold mb-2">API Error</h2>
            <p className="text-red-300 text-sm">{error}</p>
          </div>
          <button
            onClick={loadMovies}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar user={user} onLogout={onLogout} onSearch={handleSearch} />
      
      {isSearching ? (
        <div className="pt-20 px-4">
          <div className="text-center py-8">
            <div className="w-8 h-8 border-2 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white">Searching...</p>
          </div>
        </div>
      ) : searchResults.length > 0 ? (
        <div className="pt-20 px-4">
          <Row title="Search Results" movies={searchResults} />
        </div>
      ) : (
        <>
          {bannerMovie && <Banner movie={bannerMovie} />}
          
          <div className="px-4 pb-8">
            <Row title="Trending Now" movies={trendingMovies} />
            <Row title="Popular on KodFlix" movies={popularMovies} />
            <Row title="Top Rated" movies={topRatedMovies} />
          </div>
        </>
      )}

      {error && (
        <div className="fixed bottom-4 right-4 bg-red-600/20 border border-red-600/50 rounded-lg p-4 max-w-sm">
          <p className="text-red-300 text-sm">{error}</p>
        </div>
      )}
    </div>
  );
};

export default Home;
