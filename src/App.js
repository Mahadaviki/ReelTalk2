import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Reviews from './pages/Reviews';
import Recommendations from './pages/Recommendations';
import Contact from './pages/Contact';
import MovieAdmin from './pages/MovieAdmin';
import TrailerModal from './components/TrailerModal';
import './index.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  // Show notification
  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  // READ - Fetch semua movies dari JSON Server
  const fetchMovies = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3001/movies');
      
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      
      const data = await response.json();
      setMovies(data);
      setError('');
      console.log('Movies loaded:', data.length);
    } catch (err) {
      console.error('Error fetching movies:', err);
      setError('Failed to load movies. Please make sure JSON Server is running on port 3001');
      
      // Fallback data jika server tidak berjalan
      const fallbackData = [
        {
          id: 1,
          title: "Inception",
          year: 2010,
          genre: ["Sci-Fi", "Action", "Thriller"],
          rating: 4.8,
          review: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
          poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg",
          trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
          recommended: true
        },
        {
          id: 2,
          title: "The Shawshank Redemption",
          year: 1994,
          genre: ["Drama", "Crime"],
          rating: 4.9,
          review: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
          poster: "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_.jpg",
          trailer: "https://www.youtube.com/embed/6hB3S9bIaco",
          recommended: true
        }
      ];
      
      setMovies(fallbackData);
    } finally {
      setLoading(false);
    }
  };

  // CREATE - Tambah movie baru
  const addMovie = async (newMovie) => {
    try {
      // Validasi data
      if (!newMovie.title || !newMovie.genre || !newMovie.poster) {
        throw new Error('Please fill all required fields');
      }

      // Format genre menjadi array
      const formattedMovie = {
        ...newMovie,
        genre: Array.isArray(newMovie.genre) 
          ? newMovie.genre 
          : newMovie.genre.split(',').map(g => g.trim()).filter(g => g),
        rating: parseFloat(newMovie.rating) || 4.0,
        year: parseInt(newMovie.year) || new Date().getFullYear(),
        recommended: Boolean(newMovie.recommended)
      };

      const response = await fetch('http://localhost:3001/movies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formattedMovie),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to add movie');
      }
      
      const addedMovie = await response.json();
      setMovies([...movies, addedMovie]);
      showNotification('Movie added successfully!', 'success');
      return { success: true, data: addedMovie };
    } catch (err) {
      console.error('Error adding movie:', err);
      showNotification(`Failed to add movie: ${err.message}`, 'error');
      return { success: false, error: err.message };
    }
  };

  // UPDATE - Edit movie
  const updateMovie = async (id, updatedMovie) => {
    try {
      // Validasi data
      if (!updatedMovie.title || !updatedMovie.genre || !updatedMovie.poster) {
        throw new Error('Please fill all required fields');
      }

      // Format genre menjadi array
      const formattedMovie = {
        ...updatedMovie,
        genre: Array.isArray(updatedMovie.genre) 
          ? updatedMovie.genre 
          : updatedMovie.genre.split(',').map(g => g.trim()).filter(g => g),
        rating: parseFloat(updatedMovie.rating) || 4.0,
        year: parseInt(updatedMovie.year) || new Date().getFullYear(),
        recommended: Boolean(updatedMovie.recommended)
      };

      const response = await fetch(`http://localhost:3001/movies/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formattedMovie),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update movie');
      }
      
      const updated = await response.json();
      setMovies(movies.map(movie => movie.id === id ? updated : movie));
      showNotification('Movie updated successfully!', 'success');
      return { success: true, data: updated };
    } catch (err) {
      console.error('Error updating movie:', err);
      showNotification(`Failed to update movie: ${err.message}`, 'error');
      return { success: false, error: err.message };
    }
  };

  // DELETE - Hapus movie
  const deleteMovie = async (id) => {
    try {
      const response = await fetch(`http://localhost:3001/movies/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete movie');
      }
      
      setMovies(movies.filter(movie => movie.id !== id));
      showNotification('Movie deleted successfully!', 'success');
      return { success: true };
    } catch (err) {
      console.error('Error deleting movie:', err);
      showNotification(`Failed to delete movie: ${err.message}`, 'error');
      return { success: false, error: err.message };
    }
  };

  // Refresh movie list
  const refreshMovies = () => {
    fetchMovies();
    showNotification('Movies refreshed!', 'info');
  };

  // Handle trailer click
  const handleTrailerClick = (movie) => {
    setSelectedMovie(movie);
  };

  // Close trailer modal
  const closeTrailerModal = () => {
    setSelectedMovie(null);
  };

  // Initial fetch
  useEffect(() => {
    fetchMovies();
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchMovies, 30000);
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <Router>
      <div className={`App ${darkMode ? 'dark-mode' : ''}`}>
        {/* Notification */}
        {notification.show && (
          <div className={`notification ${notification.type}`}>
            {notification.message}
            <button 
              className="close-notification" 
              onClick={() => setNotification({ show: false, message: '', type: '' })}
            >
              ×
            </button>
          </div>
        )}

        <Header darkMode={darkMode} toggleTheme={toggleTheme} />
        
        {/* Error Banner */}
        {error && (
          <div className="error-banner">
            <div className="error-content">
              <strong>⚠️ Database Connection Issue</strong>
              <p>{error}</p>
              <div className="error-actions">
                <a 
                  href="http://localhost:3001/movies" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{ color: 'white', borderColor: 'white' }}
                >
                  Test Database Connection
                </a>
                <button 
                  className="btn btn-secondary"
                  onClick={fetchMovies}
                  style={{ marginLeft: '10px' }}
                >
                  Retry Connection
                </button>
              </div>
              <div className="server-instructions">
                <p>
                  <strong>To fix this issue:</strong>
                </p>
                <ol>
                  <li>Open a new terminal window</li>
                  <li>Navigate to your project folder: <code>cd reeltalk-crud</code></li>
                  <li>Run: <code>npm run server</code></li>
                  <li>Wait for "Resources: http://localhost:3001/movies" message</li>
                  <li>Refresh this page</li>
                </ol>
              </div>
            </div>
          </div>
        )}
        
        <main>
          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <h3>Loading Movie Database...</h3>
              <p>Connecting to JSON Server at http://localhost:3001</p>
              <div className="loading-details">
                <p>If this takes too long, please ensure:</p>
                <ul>
                  <li>JSON Server is running in another terminal</li>
                  <li>Port 3001 is not being used by another application</li>
                  <li>You have an active internet connection</li>
                </ul>
              </div>
            </div>
          ) : (
            <Routes>
              <Route 
                path="/" 
                element={
                  <Home 
                    movies={movies} 
                    onTrailerClick={handleTrailerClick}
                    refreshMovies={refreshMovies}
                  />
                } 
              />
              <Route 
                path="/reviews" 
                element={
                  <Reviews 
                    movies={movies} 
                    onTrailerClick={handleTrailerClick}
                  />
                } 
              />
              <Route 
                path="/recommendations" 
                element={
                  <Recommendations 
                    movies={movies} 
                    onTrailerClick={handleTrailerClick}
                  />
                } 
              />
              <Route path="/contact" element={<Contact />} />
              <Route 
                path="/admin" 
                element={
                  <MovieAdmin 
                    movies={movies}
                    onAddMovie={addMovie}
                    onUpdateMovie={updateMovie}
                    onDeleteMovie={deleteMovie}
                    onRefresh={refreshMovies}
                    onTrailerClick={handleTrailerClick}
                  />
                } 
              />
            </Routes>
          )}
        </main>
        
        <Footer />
        
        {/* Trailer Modal */}
        {selectedMovie && (
          <TrailerModal 
            movie={selectedMovie} 
            onClose={closeTrailerModal} 
          />
        )}

        {/* Additional CSS for notifications and errors */}
        <style jsx>{`
          .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 10px;
            color: white;
            font-weight: 600;
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: space-between;
            min-width: 300px;
            max-width: 400px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            animation: slideIn 0.3s ease;
          }
          
          .notification.success {
            background: linear-gradient(135deg, #4CAF50, #45a049);
          }
          
          .notification.error {
            background: linear-gradient(135deg, #f44336, #d32f2f);
          }
          
          .notification.info {
            background: linear-gradient(135deg, #2196F3, #1976D2);
          }
          
          .close-notification {
            background: transparent;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            margin-left: 15px;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: background-color 0.2s;
          }
          
          .close-notification:hover {
            background: rgba(255, 255, 255, 0.2);
          }
          
          .error-banner {
            background: linear-gradient(135deg, #FF3E00, #E03500);
            color: white;
            padding: 20px;
            text-align: center;
            position: relative;
            z-index: 100;
          }
          
          .error-content {
            max-width: 800px;
            margin: 0 auto;
          }
          
          .error-content p {
            margin: 10px 0;
            opacity: 0.9;
          }
          
          .error-actions {
            margin: 15px 0;
            display: flex;
            justify-content: center;
            gap: 10px;
            flex-wrap: wrap;
          }
          
          .server-instructions {
            background: rgba(0, 0, 0, 0.2);
            padding: 15px;
            border-radius: 8px;
            margin-top: 15px;
            text-align: left;
          }
          
          .server-instructions ol {
            margin: 10px 0 0 20px;
          }
          
          .server-instructions li {
            margin-bottom: 5px;
            font-size: 0.9rem;
          }
          
          .server-instructions code {
            background: rgba(0, 0, 0, 0.3);
            padding: 2px 6px;
            border-radius: 4px;
            font-family: monospace;
          }
          
          .loading-details {
            margin-top: 20px;
            text-align: left;
            max-width: 500px;
            margin: 20px auto;
            padding: 15px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 10px;
          }
          
          .loading-details ul {
            margin: 10px 0 0 20px;
          }
          
          .loading-details li {
            margin-bottom: 5px;
            font-size: 0.9rem;
          }
          
          @keyframes slideIn {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
        `}</style>
      </div>
    </Router>
  );
}

export default App;