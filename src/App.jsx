import {  Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import MovieSearch from './components/MovieSearch'

function App() {
  return (
    <Routes>
      <Route path='/' element={<HomePage/>} />
      <Route path='/search' element={<MovieSearch/>} />
      
    </Routes>
  )
}

export default App
