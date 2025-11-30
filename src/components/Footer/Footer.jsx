import React from 'react'
import './Footer.css'
import Youtube_icon from '/src/assets/youtube_icon.png'
import Instagram_icon from '/src/assets/instagram_icon.png'
import Twitter_icon from '/src/assets/twitter_icon.png'
import Facebook_icon from '/src/assets/facebook_icon.png'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <img src={Youtube_icon} alt="yt icon" />
        <img src={Instagram_icon} alt="insta icon" />
        <img src={Twitter_icon} alt="twitter icon" />
        <img src={Facebook_icon} alt="fb icon" />
      </div>
      <ul>
        <li>Audio Desciption</li>
        <li>Help Centre</li>
        <li>Gift Cards</li>
        <li>Media Centre</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie Preferences</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>
      <div className="copyright-text">© 2025 Netstar, Inc.</div>
    </div>
  )
}

export default Footer
