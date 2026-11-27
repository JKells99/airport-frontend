const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export function getMovies() {
    return fetch(`${API_BASE_URL}/movies/getAllMovies`)
        .then(response => response.json())
        .then(data => data)
        .catch(error => {
            console.error('Error fetching movies:', error);
            return [];
        });
}

export function deleteMovie(id) {
    return fetch(`${API_BASE_URL}/movies/${id}`, {
        method: 'DELETE'
    })
        .then(response => response.text())
        .catch(error => {
            console.error('Error deleting movie:', error);
            throw error;
        });
}

export function addMovie(movie) {
    return fetch(`${API_BASE_URL}/movies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(movie)
    })
        .then(response => response.text())
        .catch(error => {
            console.error('Error adding movie:', error);
            throw error;
        });
}