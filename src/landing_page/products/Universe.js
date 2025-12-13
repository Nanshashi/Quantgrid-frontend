import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The QuantGrid Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <img src="media/smallcaseLogo.png" />
          <p className="text-small text-muted" style={{ fontSize: "13px" }}>
            Thematic investment platform
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/streakLogo.png" style={{ width: "45%" }} />
          <p className="text-small text-muted" style={{ fontSize: "13px" }}>
            Algo & strategy platform
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/sensibullLogo.svg" style={{ width: "75%" }} />
          <p className="text-small text-muted" style={{ fontSize: "13px" }}>
            Options trading platform
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/zerodhaFundhouse.png" style={{ width: "55%" }} />
          <p className="text-small text-muted" style={{ fontSize: "13px" }}>
            Asset management
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/goldenpiLogo.png" style={{ width: "55%" }} />
          <p className="text-small text-muted" style={{ fontSize: "13px" }}>
            Bonds trading platform
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/dittoLogo.png" style={{ width: "40%" }} />
          <p className="text-small text-muted" style={{ fontSize: "13px" }}>
            Insurance
          </p>
        </div>
      </div>
    </div>
  );
}

export default Universe;
