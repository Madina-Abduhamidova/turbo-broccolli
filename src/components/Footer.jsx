import React from "react";
import "./Footer.css";
function Footer() {
  return (
    <footer>
      <img className="img-f" src="./mainfoot.png" alt="" />
      <section className="container footer">
        <img src="./logofooter.svg" alt="" />
        <div className="infos-f">
          <article className="info-f">
            <h3 className="title-f">Features</h3>
            <div className="titles">
              <span className="text-f">Link Shortening</span>
              <span className="text-f">Branded Links</span>
              <span className="text-f">Analytics</span>
            </div>
          </article>
          <article className="info-f">
            <h3 className="title-f">Resources</h3>
            <div className="titles">
              <span className="text-f">Blog</span>
              <span className="text-f">Developers</span>
              <span className="text-f">Support</span>
            </div>
          </article>
          <article className="info-f">
            <h3 className="title-f">Company</h3>
            <div className="titles">
              <span className="text-f">About</span>
              <span className="text-f">Our Team</span>
              <span className="text-f">Careers</span>
              <span className="text-f">Contact</span>
            </div>
          </article>
        </div>
        <img src="./snfoot.png" alt="" />
      </section>
    </footer>
  );
}

export default Footer;
