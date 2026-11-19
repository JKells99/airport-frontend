import Home from '../components/Home'
import './HomePage.css'

function HomePage() {
  return (
    <div className="home-page">
      <header className="home-header">
        <h1>Movie Library</h1>
      </header>
      <main className="home-content">
        <Home />
      </main>
    </div>
  )
}

export default HomePage
