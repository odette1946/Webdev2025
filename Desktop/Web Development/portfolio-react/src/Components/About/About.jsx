import React from 'react'
import './About.css'
import profil from '../../assets/profil.png'
import theme1 from '../../assets/theme1.png'

const AboutMe = () => {
  return (
    <div className="about">
      {/* Title */}
      <div className="about-title">
        <h1>About Me</h1>
        <img src={theme1} alt=""/>
      </div>

      {/* Sections */}
      <div className="about-sections">
        {/* Left */}
        <div className="about-left">
          <img src={profil} alt="Odette Bakam"/>
        </div>

        {/* Right */}
        <div className="about-right">
          <div className="about-para">
            <p>Designing intuitive user interfaces and seamless user experiences.</p>
            <p>Bringing engineering and design together to create elegant solutions.</p>
          </div>

          {/* Skills */}
          <div className="about-skills">
            <div className="about-skill"><p>HTML & CSS</p> <hr style={{width:"50%"}} /></div>
            <div className="about-skill"><p>React JS</p> <hr style={{width:"70%"}} /></div>
            <div className="about-skill"><p>JavaScript</p> <hr style={{width:"60%"}} /></div>
            <div className="about-skill"><p>Next JS</p> <hr style={{width:"50%"}} /></div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>10+ </h1>
          <p>Years of Experience</p>
        </div>
        <hr/>
        <div className="about-achievement">
          <h1>15+ </h1>
          <p>Projects Completed</p>
        </div>
        <hr/>
        <div className="about-achievement">
          <h1>20+ </h1>
          <p>Satisfied Customers</p>
        </div>
        <hr/>
      </div>
    </div>
  )
}

export default AboutMe