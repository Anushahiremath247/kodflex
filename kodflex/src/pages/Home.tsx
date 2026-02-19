import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TVHero from '../components/TVHero';
import TVShowRow from '../components/TVShowRow';

interface TVShow {
  id: number;
  name: string;
  summary: string;
  image?: {
    medium: string;
    original: string;
  };
  rating?: {
    average: number;
  };
  premiered?: string;
  genres?: string[];
  status?: string;
}

interface HomeProps {
  user: any;
  onLogout: () => void;
}

const Home: React.FC<HomeProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [trendingShows, setTrendingShows] = useState<TVShow[]>([]);
  const [popularShows, setPopularShows] = useState<TVShow[]>([]);
  const [topRatedShows, setTopRatedShows] = useState<TVShow[]>([]);
  const [nowPlayingShows, setNowPlayingShows] = useState<TVShow[]>([]);
  const [upcomingShows, setUpcomingShows] = useState<TVShow[]>([]);
  const [heroShow, setHeroShow] = useState<TVShow | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchResults, setSearchResults] = useState<TVShow[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const BASE_URL = 'https://api.tvmaze.com';

  const fetchShows = async (endpoint: string): Promise<TVShow[]> => {
    try {
      console.log(`📡 Fetching: ${BASE_URL}${endpoint}`);
      const response = await fetch(`${BASE_URL}${endpoint}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log(`✅ Success: ${endpoint}`, data.length || 0, 'shows');
      console.log("Fetched data:", data);
      return data || [];
    } catch (error) {
      console.error(`❌ Error fetching ${endpoint}:`, error);
      throw error;
    }
  };

  const loadShows = async () => {
    console.log('🎬 Starting to load TV shows...');
    setLoading(true);
    setError('');

    try {
      const [trending, popular, topRated, nowPlaying] = await Promise.all([
        fetchShows('/shows'),
        fetchShows('/shows'),
        fetchShows('/shows'),
        fetchShows('/shows')
      ]);

      // Use the same data for different categories with different sorting
      const sortedByRating = [...trending].sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0));
      const sortedByDate = [...trending].sort((a, b) => (b.premiered || '').localeCompare(a.premiered || ''));
      const filteredRunning = trending.filter(show => show.status === 'Running');
      const filteredEnded = trending.filter(show => show.status === 'Ended');

      setTrendingShows(trending.slice(0, 20));
      setPopularShows(sortedByRating.slice(0, 20));
      setTopRatedShows(sortedByRating.slice(0, 20));
      setNowPlayingShows(filteredRunning.slice(0, 20));
      setUpcomingShows(filteredEnded.slice(0, 20));

      // Set hero show from trending
      if (trending.length > 0) {
        const randomIndex = Math.floor(Math.random() * Math.min(5, trending.length));
        setHeroShow(trending[randomIndex]);
        console.log('🎯 Hero show set:', trending[randomIndex]?.name);
      }

      console.log('🎉 All TV shows loaded successfully!');
    } catch (error) {
      console.error('❌ Error loading TV shows:', error);
      setError(error instanceof Error ? error.message : 'Unknown error occurred');
      
      // Fallback TV show data
      const fallbackShows: TVShow[] = [
        {
          id: 1,
          name: "Under the Dome",
          summary: "Under the Dome is the story of a small town that is suddenly and inexplicably sealed off from the rest of the world by an enormous transparent dome.",
          image: {
            medium: "https://static.tvmaze.com/uploads/images/medium_portrait/610/1525272.jpg",
            original: "https://static.tvmaze.com/uploads/images/original_untouched/610/1525272.jpg"
          },
          rating: { average: 6.6 },
          premiered: "2013-06-24",
          genres: ["Drama", "Science-Fiction", "Thriller"],
          status: "Ended"
        },
        {
          id: 2,
          name: "Person of Interest",
          summary: "You are being watched. The government has a secret system, a machine that spies on you every hour of every day.",
          image: {
            medium: "https://static.tvmaze.com/uploads/images/medium_portrait/163/407679.jpg",
            original: "https://static.tvmaze.com/uploads/images/original_untouched/163/407679.jpg"
          },
          rating: { average: 8.8 },
          premiered: "2011-09-22",
          genres: ["Action", "Crime", "Science-Fiction"],
          status: "Ended"
        },
        {
          id: 3,
          name: "Arrow",
          summary: "After a violent shipwreck, billionaire playboy Oliver Queen was missing and presumed dead for five years before being discovered alive on a remote island.",
          image: {
            medium: "https://static.tvmaze.com/uploads/images/medium_portrait/143/358967.jpg",
            original: "https://static.tvmaze.com/uploads/images/original_untouched/143/358967.jpg"
          },
          rating: { average: 7.4 },
          premiered: "2012-10-10",
          genres: ["Drama", "Action", "Science-Fiction"],
          status: "Ended"
        }
      ];

      setTrendingShows(fallbackShows);
      setPopularShows(fallbackShows);
      setTopRatedShows(fallbackShows);
      setNowPlayingShows(fallbackShows);
      setUpcomingShows(fallbackShows);
      setHeroShow(fallbackShows[0]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    console.log('🔍 Searching for:', query);
    setIsSearching(true);
    setSearchResults([]);

    try {
      const results = await fetchShows(`/search/shows?q=${encodeURIComponent(query)}`);
      setSearchResults(results || []);
      console.log(`🔍 Search results: ${results?.length || 0} shows found`);
    } catch (error) {
      console.error('❌ Search error:', error);
      setError(error instanceof Error ? error.message : 'Search failed');
    } finally {
      setIsSearching(false);
    }
  };

  const handleShowClick = (show: TVShow) => {
    navigate(`/show/${show.id}`);
  };

  const handlePlay = () => {
    console.log('🎬 Play button clicked');
  };

  const handleMoreInfo = () => {
    console.log('ℹ️ More info button clicked');
  };

  useEffect(() => {
    loadShows();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading amazing TV shows...</p>
        </div>
      </div>
    );
  }

  if (error && !heroShow) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="bg-red-600/20 border border-red-600/50 rounded-lg p-6 mb-6">
            <h2 className="text-red-500 text-xl font-semibold mb-2">API Error</h2>
            <p className="text-red-300 text-sm">{error}</p>
          </div>
          <button
            onClick={loadShows}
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
          <TVShowRow
            title="Search Results"
            shows={searchResults}
            onShowClick={handleShowClick}
          />
        </div>
      ) : (
        <>
          {heroShow && (
            <TVHero
              show={heroShow}
              onPlay={handlePlay}
              onMoreInfo={handleMoreInfo}
            />
          )}
          
          <div className="px-4 pb-8">
            {trendingShows?.length > 0 && (
              <TVShowRow
                title="Trending Now"
                shows={trendingShows}
                onShowClick={handleShowClick}
              />
            )}
            
            {nowPlayingShows?.length > 0 && (
              <TVShowRow
                title="Currently Airing"
                shows={nowPlayingShows}
                onShowClick={handleShowClick}
              />
            )}
            
            {popularShows?.length > 0 && (
              <TVShowRow
                title="Popular on KodFlix"
                shows={popularShows}
                onShowClick={handleShowClick}
              />
            )}
            
            {topRatedShows?.length > 0 && (
              <TVShowRow
                title="Top Rated"
                shows={topRatedShows}
                onShowClick={handleShowClick}
              />
            )}
            
            {upcomingShows?.length > 0 && (
              <TVShowRow
                title="Ended Series"
                shows={upcomingShows}
                onShowClick={handleShowClick}
              />
            )}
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
