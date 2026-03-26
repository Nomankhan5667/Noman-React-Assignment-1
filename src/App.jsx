import React from "react";
import profileimg from "./image/Muhammad-Noman.png";

const App = () => {
  return (
    <div className="profile-container">
      {/* Name */}
      <h1 className="name">Muhammad Noman </h1>

      {/* intro */}
      <p className="intro">
        Hello! I am a passionate web developer learning React. I enjoy building
        modern and interactive web applications.
      </p>

      {/* Skills */}
      <h1>Skills</h1>
      <ul className="Skills-list">
        <li>HTML</li>
        <li>CSS</li>
        <li>Boostrap</li>
        <li>JavaScript</li>
        <li>React</li>
      </ul>

      {/* Image  */}
      <img className="profile-image" src={profileimg} alt="Profile" />

      {/* Footer  */}
      <footer className="footer">
        <p>@ Muhammad Noman | React Learner </p>
      </footer>
    </div>
  );
};

export default App;
