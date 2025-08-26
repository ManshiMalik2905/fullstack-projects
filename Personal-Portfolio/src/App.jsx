import React from "react";
import "./App.css";

export default function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">🌟 MyPortfolio</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Home */}
      <section id="home" className="home">
        {/* 👇 Replace the src link with your own picture */}
        {/* <img src="/images/me.jpg" alt="profile" className="profile-img"/> */}
        <h1>Hello, I'm <span className="highlight">Your Name</span></h1>
        <p className="tagline">🚀 Web Developer | React Enthusiast | Problem Solver</p>
        <a href="#projects" className="btn">✨ View My Work</a>
      </section>

      {/* About */}
      <section id="about" className="about">
        <h2>About Me</h2>
        <p>
          I’m a passionate web developer skilled in React, JavaScript, and modern 
          front-end technologies. I love creating stunning, interactive websites 
          with smooth user experiences.
        </p>
        <a href="#" className="btn">📄 Download CV</a>
      </section>

      {/* Skills */}
      <section id="skills" className="skills">
        <h2>My Skills</h2>
        <div className="skill-list">
          <div className="skill-card">⚛️ React</div>
          <div className="skill-card">💻 JavaScript</div>
          <div className="skill-card">🎨 HTML & CSS</div>
          <div className="skill-card">🟢 Node.js</div>
          <div className="skill-card">📱 Responsive Design</div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="projects">
        <h2>My Projects</h2>
        <div className="project-list">
          <div className="project-card">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f" alt="Portfolio Project" />
            <h3>Portfolio Website</h3>
            <p>A modern React portfolio with animations & smooth UI.</p>
          </div>
          <div className="project-card">
            <img src="https://images.unsplash.com/photo-1556740758-90de374c12ad" alt="E-commerce Project" />
            <h3>E-commerce Store</h3>
            <p>React + Node.js full-stack online shopping experience.</p>
          </div>
          <div className="project-card">
            <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d" alt="Blog Project" />
            <h3>Blog Platform</h3>
            <p>A blog platform built with MERN stack and authentication.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <h2>Contact Me</h2>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5"></textarea>
          <button type="submit" className="btn">📩 Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 My Portfolio | Made with 💙 in React</p>
      </footer>
    </div>
  );
}
