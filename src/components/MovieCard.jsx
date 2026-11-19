function MovieCard({ movie }) {
    return (
        <div className="movie-card">
            <h2>{movie.title}</h2>
            <p>{movie.genre}</p>
            <p>{movie.releaseDate}</p>
        </div>
    )
}

export default MovieCard;