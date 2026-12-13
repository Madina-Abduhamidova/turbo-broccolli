import React from "react";
import "./Main.css";
function Main() {
  return (
    <main>
      <section className="container main-sc">
        <div className="info-m">
          <h1 className="title-m">Advanced Statistics</h1>
          <p className="text-m">
            TTrack how your links are performing across the web with our
            advanced statistics dashboard.
          </p>
        </div>

        <article className="cards">
          <div className="card">
            <div className="icon-circle">
              <img src="./main11.png" alt="" className="icon" />
            </div>

            <h3 className="card-title">Brand Recognition</h3>
            <p className="description">
              Boost your brand recognition with each click. Generic links don’t
              mean a thing. Branded links help instil confidence in your
              content.
            </p>
          </div>
          <div className="card card2">
            <div className="icon-circle">
              <img src="./main2.png" alt="" className="icon" />
            </div>

            <h3 className="card-title">Detailed Records</h3>
            <p className="description">
              Gain insights into who is clicking your links. Knowing when and
              where people engage with your content helps inform better
              decisions.
            </p>
          </div>
          <div className="card card3">
            <div className="icon-circle">
              <img src="./main3.png" alt="" className="icon" />
            </div>

            <h3 className="card-title">Fully Customizable</h3>
            <p className="description">
              Improve brand awareness and content discoverability through
              customizable links, supercharging audience engagement.
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}

export default Main;
