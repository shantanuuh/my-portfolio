// components/Home.jsx
import React from 'react';
import { Link } from 'react-scroll';

const Home = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-white pt-16">
      <div className="text-center max-w-3xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
          Hi, I'm <span className="text-blue-600">Shantanu Harkulkar</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          A passionate developer who builds amazing digital experiences.
        </p>
        <Link
          to="projects"
          spy={true}
          smooth={true}
          offset={-70}
          duration={500}
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition-colors"
        >
          View My Work
        </Link>
      </div>
    </section>
  );
};

export default Home;