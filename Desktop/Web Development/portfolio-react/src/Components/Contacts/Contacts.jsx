/*Full Name: Odette Sandrine Bakam Nguenouho
Student ID: 
Date: October 02, 2025
*/



import React, { useState } from 'react';
import './Contacts.css';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'; // icons

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    contactNumber: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! Returning to home page...");
    window.location.href = "#"; // Redirect to home section
  };

  return (
    <div className="contact">
      <h2>Contact Me</h2>
      <div className="contact-content">
        <form onSubmit={handleSubmit}>
          <input type="text" name="firstName" placeholder="First Name" onChange={handleChange} required />
          <input type="text" name="lastName" placeholder="Last Name" onChange={handleChange} required />
          <input type="tel" name="contactNumber" placeholder="Contact Number" onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />
          <textarea name="message" placeholder="Your Message" onChange={handleChange} required></textarea>
          <button type="submit">Send Message</button>
        </form>
        <div className="contact-info">
          <p>Email: odette@example.com</p>
          <p>Phone: +123 456 7890</p>
          <p>Location: Beaverton, ON, Canada</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;