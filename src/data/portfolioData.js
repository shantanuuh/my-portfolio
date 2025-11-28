// src/data/portfolioData.js
export const portfolioData = {
  personalInfo: {
    name: "Shantanu Harkulkar",
    title: "Full Stack Developer",
    email: "shantanuharkulkar4@gmail.com",
    location: "Mumbai, India",
    bio: "I'm a passionate developer who creates amazing digital experiences with modern technologies.",
    longBio: "With over 3 years of experience in web development, I specialize in creating responsive, user-friendly applications. I'm passionate about clean code, innovative solutions, and continuous learning."
  },

  skills: [
    { name: "AI Application", level: 90 },
    { name: "React", level: 85 },
    { name: "JavaScript", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "Python", level: 75 },

  ],

  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with React and Node.js",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      github: "https://github.com/yourusername/project1",
      live: "https://yourapp.com",
      image: "/project1.jpg"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates",
      technologies: ["React", "Firebase", "Material-UI"],
      github: "https://github.com/yourusername/project2",
      live: "https://yourapp.com",
      image: "/project2.jpg"
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "Real-time weather forecasting application with interactive maps",
      technologies: ["JavaScript", "API", "Chart.js"],
      github: "https://github.com/yourusername/project3",
      live: "https://yourapp.com",
      image: "/project3.jpg"
    }
  ],

  socialLinks: {
    github: "https://github.com/shantanuuh",
    linkedin: "https://www.linkedin.com/in/shantanu-harkulkar-563b38269/",
    twitter: "https://twitter.com/yourusername"
  }
};