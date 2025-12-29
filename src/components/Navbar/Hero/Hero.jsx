import React from "react";
import "./Hero.css";
import profile_img from "../../../assets/my-profile.png";
import AnchorLink from 'react-anchor-link-smooth-scroll';

const Hero = () => {
  return (
    <div id="hero" className="hero">
        <img src={profile_img} alt="" />
        <h1 className="hero-name">Hello, I'm Ajmal Abdul Kareem</h1>
        <p>
            I'm a passionate web developer specializing in creating beautiful and functional websites. Let's build something amazing together!
        </p>
        <div className="hero-action">
            <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>
            <div className="hero-resume">My Resume</div>
        </div>
    </div> 
  )               
}
export default Hero;