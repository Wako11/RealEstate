import React from 'react'
import './about.css'
import about_img from '../../assets/about.jpg'
import play_icon from '../../assets/play-icon.png'

const About = ({setPlayState}) => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about_img} alt="" className='about-img'/>
            <img src={play_icon} alt="" className='play-icon' onClick={()=>{setPlayState(true)}}/>
        </div>
        <div className="about-right">
            <h3>About WakoRealtors</h3>
            <h2>Ensuring Comfort and Quality match Prices</h2>
            <p>Wakonet Realtors is a premier online platform that transforms how people find, buy, and rent properties. The website bridges the gap between property seekers and real estate professionals by offering a seamless digital marketplace. Users can easily browse through an extensive catalog of residential and commercial listings, including apartments, family homes, and office spaces. With its modern design, the platform ensures that searching for a new home is efficient, straightforward, and entirely stress-free.</p>
            <p>As a powerful advertising hub, we offer property owners and agents unmatched market visibility. Our platform provides dynamic listing tools that allow you to showcase your properties using high-definition imagery, detailed descriptions, and transparent pricing. By leveraging targeted search filters, we connect your advertisements directly with highly motivated buyers and tenants. This data-driven approach maximizes your property's engagement, speeds up transactions, and effortlessly scales your digital real estate presence.</p>
            <p>Beyond property listings, we are dedicated to providing a secure, transparent, and deeply informed user experience. We implement strict verification processes to ensure every advertisement is authentic, giving you complete peace of mind. Visitors can access critical market insights, localized pricing trends, and professional guidance to make confident housing decisions. By combining innovative advertising technology with robust safety, Wakonet Realtors stands out as your trusted leader in modern property solutions.</p>
        </div>
    </div>
  )
}

export default About
