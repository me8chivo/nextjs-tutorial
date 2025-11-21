import React from 'react'
import Hero from './Hero/Hero'
import Tours from './Tours/Tours'
import Member from './Member/Member'
import Review from './Reviews/Review'
import News from './News/News'
import Footer from './Footer/Footer'




const Home = () => {
  return (
    <div className='overflow-hidden'>
      <Hero />
      <Tours />
      <Member />
      <Review />
      <News />
      <Footer />
    </div>
  )
}

export default Home
