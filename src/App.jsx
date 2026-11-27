import { Link, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import MovieSearch from './components/MovieSearch'
import AddMovie from './components/AddMovie'

function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/search">Search</Link>
        <Link to="/add">Add Movie</Link>
      </nav>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/search' element={<MovieSearch/>} />
        <Route path='/add' element={<AddMovie/>} />
      </Routes>
    </>
  )
}

export default App
