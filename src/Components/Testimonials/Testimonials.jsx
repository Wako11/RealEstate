import React, { useRef } from 'react'
import './testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'

import user_1 from '../../assets/user-1.jpg'
import user_2 from '../../assets/user-2.jpg'
import user_3 from '../../assets/user-3.jpg'
import user_4 from '../../assets/user-4.jpg'

const Testimonials = () => {

    const slider = useRef();

    let tx = 0;

    const slideForward = () => {
        if(tx > -50){
            tx-=25;
        }
        slider.current.style.transform = `translateX(${tx}%)`
    }

    const slideBackward = () => {
        if(tx < 0){
            tx+=25;
        }
        slider.current.style.transform = `translateX(${tx}%)`
    }

  return (
    <div className='testimonials'>
      <img src={next_icon} alt="" className='next-btn' onClick={slideForward}/>
      <img src={back_icon} alt="" className='back-btn' onClick={slideBackward}/>
      <div className="slider">
        <ul ref={slider}>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_4} alt=''/>
                        <div>
                            <h3>Runda</h3>
                            <span>Wako's Villa</span>
                        </div>
                    </div>
                    <p>Spanning over twelve thousand square feet of pure opulence, this majestic estate boasts seven lavish bedrooms, a professional chef’s kitchen, and a private wellness spa. Automated smart-home systems effortlessly control the climate, lighting, and security. Outside, landscaped Italian gardens surround a stunning Olympic-sized heated swimming pool. Price: ksh14,500,000</p>
                </div>
            </li>
             <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_3} alt=''/>
                        <div>
                            <h3>Lavington</h3>
                            <span>Azure Penthouse</span>
                        </div>
                    </div>
                    <p>Perched high above the city skyline, this architectural masterpiece features wrapping terraces, a glass-enclosed wine cellar, and a personal rooftop helipad. The interior showcases custom velvet furnishings, rare crystals, and gold-leaf accents throughout the massive entertaining spaces. Residents enjoy 24/7 concierge service and elite building amenities. Price: ksh18,200,000</p>
                </div>
            </li>
             <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_2} alt=''/>
                        <div>
                            <h3>Karen</h3>
                            <span>Luminary Villa</span>
                        </div>
                    </div>
                    <p>Nestled securely on an exclusive beachfront lot, this tropical paradise offers direct ocean access and complete privacy. The expansive open-floor plan seamlessly blends indoor luxury with an outdoor oasis featuring a sunken lounge and swim-up bar. It contains a twelve-car subterranean garage and separate detached guest quarters. Price: ksh22,000,000</p>
                </div>
            </li>
             <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_1} alt=''/>
                        <div>
                            <h3>LakeView</h3>
                            <span>Obsidian Mano</span>
                        </div>
                    </div>
                    <p>Tucked away in a prestigious gated community, this ultra-modern fortress combines dramatic dark slate accents with warm, rich hardwoods. It showcases an indoor basketball court, a pristine climate-controlled car gallery, and a tranquil Zen courtyard with cascading waterfalls. The master suite includes a boutique walk-in dressing room. Price: ksh16,900,000</p>
                </div>
            </li>
        </ul>
      </div>
    </div>
  )
}

export default Testimonials
