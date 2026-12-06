import React from 'react'
import './contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'

const Contact = () => {
  return (
    <div className='contact'>
      <div className="contact-col">
        <h3>Send us a Message<img src={msg_icon} alt=""/></h3>
        <p>Feel free to reach ou through contact form or find our contact
            information below. Your feedback, questions, and suggestions are
            important to us we strive to provide exceptionals service to our
            realtor community.
        </p>
        <ul>
            <li><img src={mail_icon} alt=""/>wakonet10@gmail.com</li>
            <li><img src={phone_icon} alt=""/>0794487104</li>
            <li><img src={location_icon} alt=""/>21 Butere</li>
        </ul>
      </div>
      <div className="contact-col">
        <form>
          <label>Your Name</label>
          <input type="text" name='name' placeholder='Enter your name' required/>
          <label>Phone number</label>
          <input type='tel' name='phone' placeholder='Enter your mobile number' required/>
          <label>Write your message here</label> 
          <textarea name='message' rows='6' placeholder='Enter your Message' required></textarea>
          <button type='submit' className='btn dark-btn'>Submit Now <img src={white_arrow} alt=""/></button>
        </form>
        <span>Sending...Please Wait</span>
      </div>
    </div>
  )
}

export default Contact
