export function getMovies() {
    return fetch('http://localhost:8080/movies/getAllMovies')
        .then(response => response.json())
        .then(data => data)
        .catch(error => {
            console.error('Error fetching movies:', error);
            return [];
        });
}