import React from "react"
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import About from './Components/About/About'
import Contacts from './Components/Contacts/Contacts'
import Projects from './Components/Projects/Projects'
import Services from './Components/Services/Services'
import "./styles/App.css";
const App=( ) =>{ 
  return(
    <div>
      <Navbar/>
      <Hero/>
      <About/>
      <Services/>
      <Projects/>
      <Contacts/>
    </div>
  )
}

export default App