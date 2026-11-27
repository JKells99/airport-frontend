import { deleteMovie } from '../services/MovieAPICalls'

function MovieCard({ movie, onDelete }) {
    const handleDelete = () => {
        deleteMovie(movie.movieId).then(() => {
            onDelete(movie.movieId)
        })
    }

    return (
        <div className="movie-card">
            <h2>{movie.title}</h2>
            <p>{movie.genre}</p>
            <p>{movie.releaseDate}</p>
            <button className="delete-btn" onClick={handleDelete}>Delete</button>
        </div>
    )
}

export default MovieCard;