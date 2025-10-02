/*Full Name: Odette Sandrine Bakam Nguenouho
Student ID: 
Date: October 02, 2025
*/




import React from 'react';
import './Projects.css';
import project1 from '../../assets/project1.png';
import project2 from '../../assets/project2.png';
import project3 from '../../assets/project3.png';

const Projects = () => {
  return (
    <div className="projects">
      <h2>My Projects</h2>
      <div className="projects-container">
        <div className="project-card">
          <img src={project1} alt="Project 1" />
          <h3>RF Coaxial Resonator Filter</h3>
          <p>Designed and simulated high-frequency filters using ADS and CST for comms systems.</p>
        </div>
        <div className="project-card">
          <img src={project2} alt="Project 2" />
          <h3>Superconducting Qubit Circuits</h3>
          <p>Designed, fabricated, and tested superconducting qubits for quantum computing.</p>
        </div>
        <div className="project-card">
          <img src={project3} alt="Project 3" />
          <h3>Planar Antenna Arrays</h3>
          <p>Developed and validated antennas using CST and HFSS matched with lab testing.</p>
        </div>
      </div>
    </div>
  );
};

export default Projects;