import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-5 mt-5" id="supportWrapper">
        <h4>Support Portal</h4>
        <a href="">Track Ticekts</a>
      </div>
      <div className="row p-5">
        <div className="col-6 p-5">
          <h2>Search for an answer or browse help topics to create a ticket</h2>
          <input placeholder="Eg. How do I activate F&O" />
          <br />
          <a href="" style={{ marginRight: "20px" }}>
            Track account opening
          </a>
          <a href="" style={{ marginRight: "20px" }}>
            Track segment activation
          </a>
          <a href="" style={{ marginRight: "20px" }}>
            Intraday margins
          </a>
          <a href="" style={{ marginRight: "20px" }}>
            Kite user manual
          </a>
        </div>
        <div className="col-6 p-5">
          <h2>featured</h2>
          <ol>
            <li>
              <a href="" style={{ lineHeight: "2.5" }}>
                Current Takeovers and Delisting - January 2024
              </a>
            </li>
            <li>
              <a href="">Latest Intraday leverages - MIS & CO</a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
