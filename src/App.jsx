import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hero from './componnets/Hero';
import Home from './pages/Home';
import MovieDetails from './componnets/HomeCom/movieDetails'; // Adjust path if needed

function App() {
  return (
    <Router>
      <Hero /> {/* This will show on all pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies/:title" element={<MovieDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
