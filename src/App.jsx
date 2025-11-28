// App.js
import React from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Collaboration from './components/Collaboration';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Collaboration />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>&copy; 2024 Your Name. All rights reserved.</p>
          <p className="mt-2 text-gray-400">
            Built with React and Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;