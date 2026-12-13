import React from "react";
import "./Header.css";
function Header() {
  return (
    <header>
      <nav className="container">
        <div className="nav-1">
          <img src="./logo.svg" alt="" />
          <div className="links">
            <a className="link" href="#">
              Features
            </a>
            <a className="link" href="#">
              Pricing
            </a>
            <a className="link" href="#">
              Resources
            </a>
          </div>
        </div>
        <div className="nav-log">
          <a className="link" href="#">
            Login
          </a>
          <button className="btn sign">Sign Up</button>
        </div>
      </nav>
      <section className="container head-sc">
        <div className="info">
          <h1 className="title">More than just short</h1>
          <p className="text">
            Build your brands recognition and get detailed insights on how your
            links are performing.
          </p>
          <button className="btn start">Get Started</button>
        </div>
        <img src="./headerfoto.png" alt="" />
      </section>
    </header>
  );
}

export default Header;
