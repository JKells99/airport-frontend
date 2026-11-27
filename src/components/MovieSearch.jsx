import { useState, useEffect } from 'react'

function MovieSearch() {
    const [input, setInput] = useState('')
    const [searchTerm, setSearchTerm] = useState('')
    const [results, setResults] = useState([])

    useEffect(() => {
        if (searchTerm) {
            fetch(`http://localhost:8080/movies/searchByGenre/${searchTerm}`)
                .then(response => response.json())
                .then(data => setResults(data))
                .catch(error => {
                    console.error('Error fetching movie:', error);
                    setResults([]);
                });
        }
    }, [searchTerm]);

    const handleSearch = (event) => {
        event.preventDefault();
        setSearchTerm(input);
    };

    return (
        <div className="search-page">
            <h1>Search Movies</h1>
            <form className="search-form" onSubmit={handleSearch}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Search by genre..."
                />
                <button type="submit">Search</button>
            </form>

            <div className="movie-grid">
                {results.length > 0 && results.map(movie => (
                    <div className="movie-card" key={movie.id}>
                        <h2>{movie.title}</h2>
                        <p>{movie.genre}</p>
                        <p>{movie.releaseDate}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MovieSearch;
