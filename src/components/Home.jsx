import React from "react";
import "./styles/Home.css";
import sampleImage from "./assets/bg.avif";

function Home() {
  return (
    <section className="home">
      <div className="home-content">
        <h1>Transform your ideas into digital experiences</h1>
        <p>
          Empower your creativity, shape your digital identity, and showcase
          your unique vision with intuitive tools and seamless user experience.
          <strong> Let’s Start! No coding skills required.</strong>
        </p>
        <div className="home-buttons">
          <button className="btn-primary">Start Building Now</button>
          <button className="btn-secondary">Get a Demo</button>
        </div>
        <p className="note">Try Flow. No credit card required</p>
      </div>

      <div className="home-image">
        <img src={sampleImage} alt="Flow Design Mockup" />
      </div>
    </section>
  );
}

export default Home;
