import { useState } from 'react'
import { addMovie } from '../services/MovieAPICalls'

function AddMovie() {
    const [title, setTitle] = useState('')
    const [genre, setGenre] = useState('')
    const [releaseDate, setReleaseDate] = useState('')
    const [message, setMessage] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        addMovie({ title, genre, releaseDate })
            .then(response => {
                setMessage(response)
                setTitle('')
                setGenre('')
                setReleaseDate('')
            })
            .catch(() => {
                setMessage('Failed to add movie.')
            })
    }

    return (
        <div className="add-movie-page">
            <h1>Add a Movie</h1>
            <form className="add-movie-form" onSubmit={handleSubmit}>
                <div>
                    <label>Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Movie title"
                    />
                </div>
                <div>
                    <label>Genre</label>
                    <input
                        type="text"
                        value={genre}
                        onChange={(e) => setGenre(e.target.value)}
                        placeholder="Genre"
                    />
                </div>
                <div>
                    <label>Release Date</label>
                    <input
                        type="text"
                        value={releaseDate}
                        onChange={(e) => setReleaseDate(e.target.value)}
                        placeholder="Release date"
                    />
                </div>
                <button type="submit">Add Movie</button>
            </form>
            {message && <p className="add-movie-message">{message}</p>}
        </div>
    )
}

export default AddMovie
