import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';   
import AboutMe from './components/AboutMe';  
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />       
      <AboutMe />     
      <Experience />
      <Projects />
      <Achievements />
      <Contact />
      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;
