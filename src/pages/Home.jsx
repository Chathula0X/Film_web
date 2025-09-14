import React from 'react'
import PhotoMotion from '../componnets/HomeCom/PhotoMotion'
import Navbar from '../componnets/Navbar'
import MovieCard from '../componnets/HomeCom/MovieCard'
import Footer from '../componnets/Footer '

function Home() {
  return (
    
    <div>
        <PhotoMotion />
        <Navbar />
        <MovieCard />
        <Footer />
    </div>
  )
}

export default Home