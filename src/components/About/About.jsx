import React from "react";
import "./About.css";
import theme_pattern from "../../assets/theme_pattern.svg";



const About = () => {
  return (
    <div id="about" className="about">
        <div className="about-title">
            <h1>About Me</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="about-sections">
           
           <div className="about-right">
            <div className="about-para">
                <p>i am a passionate developer with experience in building responsive and user-friendly web applications</p>
                <p>My journey in programming started when I was young, and I've been fascinated by the endless possibilities of creating digital experiences ever since</p>
            </div>
              </div>
            <div className="about-skills">
                <div className="about-skill"><p>HTML&CSS</p><hr style={{width:"50%"}} /></div>
                <div className="about-skill"><p>React JS</p><hr style={{width:"70%"}} /></div>
                <div className="about-skill"><p>JavaScript</p><hr style={{width:"60%"}} /></div>
                <div className="about-skill"><p>Node&Express</p><hr style={{width:"50%"}} /></div>
                <div className="about-skill"><p>MongoDB</p><hr style={{width:"70%"}} /></div>
            </div>
           
        </div>
        
        
        <div className="about-achievments">
            <div className="about-achievment">
                <h1>6+</h1>
                <p>MONTHS OF EXPERIENCE</p>
            </div>
            <hr />
             <div className="about-achievment">
                <h1>6+</h1>
                <p>PROJECTS COMPLETED</p>
            </div>
            <hr />
             <div className="about-achievment">
                <h1>6+</h1>
                <p>HAPPY CLIENTS</p>
            </div>
        </div>
    </div>
  )
}

export default About;