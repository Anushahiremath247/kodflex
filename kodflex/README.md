# KodFlix - Netflix-Style Movie Streaming Application

A professional Netflix-inspired movie streaming application built with React, TypeScript, and Tailwind CSS. Features TMDB API integration, glassmorphic authentication, and a modern, responsive design.

## 🎬 Features

### 🎯 Core Functionality
- **TMDB API Integration**: Fetch real movie data from The Movie Database API
- **Netflix-Style UI**: Replicates the look and feel of Netflix's landing page
- **Glassmorphic Design**: Modern glassmorphism effects for login/registration
- **Movie Categories**: Trending, Popular, Top Rated, Now Playing, and Upcoming movies
- **Search Functionality**: Search for movies by title
- **Movie Details**: Detailed view with trailers, ratings, and similar movies

### 🔐 Authentication System
- **User Registration**: Sign up with email, name, phone number, and password
- **Login System**: Secure authentication with email verification simulation
- **Email Verification**: Simulated email verification process
- **Password Reset**: Password reset functionality
- **Persistent Sessions**: User sessions stored in localStorage

### 🎨 Design Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Glassmorphic UI**: Modern glassmorphism effects with backdrop blur
- **Smooth Animations**: Hover effects, transitions, and loading states
- **Dark Theme**: Netflix-inspired dark color scheme
- **Custom Scrollbar**: Styled scrollbars for better UX

### 🧪 Testing
- **Unit Tests**: Comprehensive test coverage for API services
- **Integration Tests**: Tests for TMDB API connectivity
- **Authentication Tests**: Complete auth flow testing

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory**
   ```bash
   cd kodflex
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
kodflex/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── components/
│   │   ├── Login.tsx          # Glassmorphic login component
│   │   ├── Register.tsx       # Glassmorphic registration component
│   │   ├── Navbar.tsx         # Navigation bar with search
│   │   ├── Hero.tsx           # Featured movie hero section
│   │   └── MovieRow.tsx       # Horizontal movie scroll row
│   ├── pages/
│   │   ├── Home.tsx           # Main landing page
│   │   └── MovieDetails.tsx   # Movie details page
│   ├── services/
│   │   ├── tmdbApi.ts         # TMDB API service
│   │   ├── authService.ts     # Authentication service
│   │   ├── tmdbApi.test.ts    # API tests
│   │   └── authService.test.ts # Auth tests
│   ├── App.tsx                # Main app component with routing
│   ├── index.tsx              # React DOM entry point
│   └── index.css              # Global styles and Tailwind
├── package.json
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.js          # PostCSS configuration
└── README.md
```

## 🔧 Configuration

### TMDB API
The application uses the TMDB API key: `2ac243714eb51a261560fde07afdfaf1`

### Tailwind CSS
Custom configuration includes:
- Netflix color palette
- Custom animations
- Glassmorphism utilities

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

## 🎯 API Endpoints Used

### TMDB API
- `/trending/movie/{time_window}` - Get trending movies
- `/movie/popular` - Get popular movies
- `/movie/top_rated` - Get top rated movies
- `/movie/now_playing` - Get now playing movies
- `/movie/upcoming` - Get upcoming movies
- `/search/movie` - Search movies
- `/movie/{id}` - Get movie details
- `/movie/{id}/similar` - Get similar movies
- `/genre/movie/list` - Get movie genres

## 🎨 Design System

### Colors
- **Netflix Red**: `#E50914`
- **Netflix Black**: `#141414`
- **Netflix Dark**: `#181818`
- **Netflix Gray**: `#333333`

### Components
- **Glass Effect**: `backdrop-filter: blur(10px)`
- **Hover States**: Scale and opacity transitions
- **Loading States**: Custom spinners and skeletons

## 🔐 Authentication Flow

1. **Registration**: User fills out form with email, name, phone, password
2. **Email Verification**: Simulated email verification (2-second delay)
3. **Login**: User logs in with verified credentials
4. **Session Management**: User data stored in localStorage
5. **Logout**: Clear session and redirect to login

## 📱 Responsive Breakpoints

- **Mobile**: `< 768px`
- **Tablet**: `768px - 1024px`
- **Desktop**: `> 1024px`

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **TMDB** for providing the movie database API
- **Netflix** for design inspiration
- **Tailwind CSS** for utility-first CSS framework
- **Lucide React** for beautiful icons

## 🐛 Troubleshooting

### Common Issues

1. **API Key Issues**: Ensure TMDB API key is valid
2. **CORS Issues**: Development server should handle CORS
3. **Build Errors**: Check Node.js version compatibility
4. **Styling Issues**: Ensure Tailwind CSS is properly configured

### Performance Tips

1. **Image Optimization**: Uses TMDB's image optimization
2. **Lazy Loading**: Movies load as needed
3. **Code Splitting**: React Router handles code splitting
4. **Caching**: API responses are cached in service

## 📞 Support

For support, please open an issue on GitHub or contact the development team.

---

**KodFlix** - Your gateway to endless entertainment! 🎬✨
