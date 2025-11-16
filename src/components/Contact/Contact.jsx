import React from 'react'
import "./Contact.css"
import msg_icon from "../../assets/msg-icon.png"
import mail_icon from "../../assets/mail-icon.png"
import phone_icon from "../../assets/phone-icon.png"
import location_icon from "../../assets/location-icon.png"


export default function Contact() {
  return (
    <div className='contact'>
        <div className="contact-col">
            <h3>Send us a message <img src={msg_icon} alt="" /></h3>
            <p>Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>
            <ul>
                <li> <img src={mail_icon} alt="" />kishanpandey.dev@gmail.com</li>
                <li> <img src={phone_icon} alt="" />+91 9518479849</li>
                <li><img src={location_icon} alt="" /> cyber hub,Sec 18,Gurugram</li>

            </ul>
        </div>
        <div className="contact-col">
            <form action=" ">
                <label htmlFor="">Your name</label>
                <input type="text" name='name' placeholder='Enter your name' required/>
                <label htmlFor="">Phone Number</label>
                <input type="tel" name='phone' placeholder='Enter your number'  required/>
                <label htmlFor="">Write your message</label>
                <textarea name="message" rows="6" placeholder='Enter your message'>

                </textarea>
                <button type='submit' className=' btn dark-btn'>Submit</button>

            </form>
        </div>

    </div>
  )
}
