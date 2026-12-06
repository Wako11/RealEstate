import React from 'react'
import './hero.css'
import dark_arrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
        <div className="hero-text">
            <h1>Where Exceptional Legacies Find Their Home</h1>
            <p>For those who view real estate not just as property, but as a masterpiece of personal legacy, 
                we offer an unparalleled approach to the market. We curate the world’s most exclusive estates
                 with absolute discretion, ensuring your next acquisition is as seamless as it is extraordinary.</p>
            <button className='btn'>Explore More<img src={dark_arrow} alt=''/></button>
        </div>
      
    </div>
  )
}

export default Hero
