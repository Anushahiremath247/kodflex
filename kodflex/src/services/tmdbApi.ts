import axios from 'axios';

const API_KEY = '2ac243714eb51a261560fde07afdfaf1';
const BASE_URL = 'https://api.themoviedb.org/3';

export interface Movie {
  id: number;
  title: string;
  poster_path: string;
  backdrop_path: string;
  overview: string;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
  original_language: string;
  popularity: number;
  video?: boolean;
  adult?: boolean;
}

export interface MovieDetails extends Movie {
  genres: { id: number; name: string }[];
  runtime: number;
  status: string;
  tagline: string;
  imdb_id: string;
  production_companies: {
    id: number;
    name: string;
    logo_path: string;
  }[];
  videos: {
    results: {
      id: string;
      key: string;
      name: string;
      site: string;
      type: string;
    }[];
  };
}

export interface Genre {
  id: number;
  name: string;
}

class TmdbApiService {
  private api = axios.create({
    baseURL: BASE_URL,
    params: {
      api_key: API_KEY,
      language: 'en-US',
    },
    timeout: 10000, // 10 second timeout
  });

  private async makeRequest<T>(endpoint: string, retries = 3): Promise<T> {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        console.log(`📡 TMDB API Request (Attempt ${attempt}/${retries}): ${endpoint}`);
        const response = await this.api.get(endpoint);
        
        if (response.status === 200) {
          console.log(`✅ TMDB API Success: ${endpoint}`);
          return response.data;
        } else {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
      } catch (error) {
        console.error(`❌ TMDB API Error (Attempt ${attempt}/${retries}):`, error);
        
        if (attempt === retries) {
          throw error;
        }
        
        // Wait before retrying (exponential backoff)
        const delay = Math.min(1000 * Math.pow(2, attempt - 1), 5000);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
    
    throw new Error('Max retries exceeded');
  }

  async getTrendingMovies(timeWindow: 'day' | 'week' = 'day'): Promise<Movie[]> {
    return this.makeRequest<Movie[]>(`/trending/movie/${timeWindow}`);
  }

  async getPopularMovies(page: number = 1): Promise<Movie[]> {
    return this.makeRequest<Movie[]>('/movie/popular');
  }

  async getTopRatedMovies(page: number = 1): Promise<Movie[]> {
    return this.makeRequest<Movie[]>('/movie/top_rated');
  }

  async getNowPlayingMovies(page: number = 1): Promise<Movie[]> {
    return this.makeRequest<Movie[]>('/movie/now_playing');
  }

  async getUpcomingMovies(page: number = 1): Promise<Movie[]> {
    return this.makeRequest<Movie[]>(`/movie/upcoming?page=${page}`);
  }

  async getMoviesByGenre(genreId: number, page: number = 1): Promise<Movie[]> {
    return this.makeRequest<Movie[]>(`/discover/movie?with_genres=${genreId}&page=${page}`);
  }

  async searchMovies(query: string, page: number = 1): Promise<Movie[]> {
    return this.makeRequest<Movie[]>(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`);
  }

  async getMovieDetails(movieId: number): Promise<MovieDetails> {
    return this.makeRequest<MovieDetails>(`/movie/${movieId}?append_to_response=videos`);
  }

  async getSimilarMovies(movieId: number): Promise<Movie[]> {
    return this.makeRequest<Movie[]>(`/movie/${movieId}/similar`);
  }

  async getGenres(): Promise<Genre[]> {
    return this.makeRequest<Genre[]>('/genre/movie/list');
  }

  getImageUrl(path: string, size: 'w92' | 'w154' | 'w185' | 'w342' | 'w500' | 'w780' | 'original' = 'w500'): string {
    return `https://image.tmdb.org/t/p/${size}${path}`;
  }
}

export const tmdbApi = new TmdbApiService();
