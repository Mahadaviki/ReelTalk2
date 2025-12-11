const LOCAL_STORAGE_KEY = 'reeltalk_movies';

const getMovies = () => {
  const movies = localStorage.getItem(LOCAL_STORAGE_KEY);
  return movies ? JSON.parse(movies) : [];
};

const saveMovies = (movies) => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(movies));
};

const movieService = {
  // READ
  getAll: () => getMovies(),
  
  // CREATE
  add: (movie) => {
    const movies = getMovies();
    const newMovie = {
      ...movie,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    movies.push(newMovie);
    saveMovies(movies);
    return newMovie;
  },
  
  // UPDATE
  update: (id, updatedMovie) => {
    const movies = getMovies();
    const index = movies.findIndex(m => m.id === id);
    if (index !== -1) {
      movies[index] = { ...movies[index], ...updatedMovie, updatedAt: new Date().toISOString() };
      saveMovies(movies);
      return movies[index];
    }
    return null;
  },
  
  // DELETE
  delete: (id) => {
    const movies = getMovies();
    const filteredMovies = movies.filter(m => m.id !== id);
    saveMovies(filteredMovies);
    return true;
  },
  
  // Seed initial data
  seedInitialData: () => {
    if (getMovies().length === 0) {
      const initialMovies = [
        {
          id: 1,
          title: "Inception",
          year: 2010,
          genre: ["Sci-Fi", "Action", "Thriller"],
          rating: 4.8,
          review: "A thief who steals corporate secrets through dream-sharing technology...",
          poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg",
          trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
          recommended: true,
          createdAt: new Date().toISOString()
        }
      ];
      saveMovies(initialMovies);
    }
  }
};

export default movieService;