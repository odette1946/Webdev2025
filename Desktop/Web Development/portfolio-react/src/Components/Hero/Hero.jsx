/*Full Name: Odette Sandrine Bakam Nguenouho
Student ID: 
Date: October 02, 2025
*/



import react from 'react'
import './Hero.css'

const Hero=( ) =>{ 
  return(
    <div className='hero'>
    
        <h1><span> 
            I am Odette Bakam </span>
            RF engineer, Strong expertise in RF  & Embedded system design
        </h1>
        <p>
           I am an Electrical, Electronics, and Computer Systems Engineer with over 
           10 years of experience in academia, industry, and lab environments. 
           My mission is to design and implement innovative RF systems and electronic 
           solutions by combining advanced simulation tools with practical applications. 
           I am committed to creating reliable, high-performance technologies that bridge 
           theory and real-world impact through collaboration and innovation."
        </p>
        <div className ="hero-action">
            <div className ="hero-connect">Connect With me</div>
            {/* Resume Download */}
            <a href="/resume.pdf" download className="hero-resume">
            My Resume
            </a>
        </div>       
    </div>
  )
}

export default Hero