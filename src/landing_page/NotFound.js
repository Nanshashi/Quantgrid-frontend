import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function NotFound() {
  return (
    <>
      <Navbar />
      <div className="container p-5 mt-5 mb-5">
        <div className="row text-center">
          <h1 className="mt-5">404 NOT FOUND</h1>
          <p className="text-muted">
            Sorry, the page you are looking for does not exist.
          </p>
        </div>
      </div>
      <div className="row text-center">
        <button
          className="p-2 btn btn-primary fs-5 mb-5 mt-3"
          style={{ width: "20%", margin: "0 auto" }}
        >
          <a href="/" style={{ color: "white", textDecoration: "none" }}>
            Go to Home Page
          </a>
        </button>
      </div>
      <Footer />
    </>
  );
}

export default NotFound;
