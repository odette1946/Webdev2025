/*Full Name: Odette Sandrine Bakam Nguenouho
Student ID: 
Date: October 02, 2025
*/




import React from 'react';
import './Services.css';
import Theme2 from '../../assets/Theme2.png'

const services = [
    { title: 'Circuit Design', 
        description: 'Analog, digital, and RF circuit design.' 
    },
    { title: 'Simulation', 
        description: 'Expertise in simulating physical systems using COMSOL, MATLAB, SPICE, and other EDA tools.' 
    },
    { title: 'Embedded Systems', 
        description: 'Firmware development and prototyping.' 
    },
     { title: 'Web Designer & Developper', 
        description: 'Web design using HTLM, CSS, React, javaScript.' 
    },

];

const Services = () => {
  return (
    <section className="services">
      <h2>My Services</h2>
      <img src={Theme2} alt=""/>
      <p className="text-muted-foreground mb-16 max-w-2xl mx-auto">
          "I offer specialized engineering services in RF system design, PCB layout, and electromagnetic simulation, 
          combining over a decade of academic, lab, and industry experience. By leveraging advanced tools and a strong 
          foundation in electrical, electronics, and computer systems engineering, I deliver innovative, reliable, 
          and high-performance solutions tailored to meet client and project needs." In addition, I bring strong skills in web development, 
          creating digital platforms that complement and extend technical projects."
        </p>
      <div className="service-list">
        {services.map((service, i) => (
          <div key={i} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;