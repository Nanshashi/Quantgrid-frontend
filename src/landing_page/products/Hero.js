import React from "react";

function Hero() {
  return (
    <div className="container border-bottom">
      <div className="text-center mb-5 mt-5 p-3">
        <h1>Technology</h1>
        <h3 className="text-muted fs-4 mt-3 mb-3">
          Sleek, modern and intutive trading platforms
        </h3>
        <p>
          Checkout out our{" "}
          <a href="#" style={{ textDecoration: "none" }}>
            investment offerings &nbsp;
            <i class="fa-solid fa-arrow-right-long"></i>
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
