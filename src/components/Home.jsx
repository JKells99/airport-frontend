import { useEffect, useState } from 'react';
import { getMovies } from '../services/MovieAPICalls';
import MovieCard from './MovieCard';

function Home() {

    const [movies , setMovies] = useState([])

    useEffect(() => {
        getMovies()
        .then(data => setMovies(data))
        .catch(error => {
            console.error('Error fetching movies:', error);
        });
    }, []);

    const handleDelete = (movieId) => {
        setMovies(movies.filter(movie => movie.movieId !== movieId))
    }

  return (
    <div className="movie-grid">
        {movies.map(movie =>(
        <MovieCard key={movie.movieId} movie={movie} onDelete={handleDelete} />
    ))}
    </div>
    
    );
}

export default Home;