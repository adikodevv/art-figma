import React from "react";
import ab from "../../src/image/about 4.svg";

const Data = () => {
  return (
    <div id="data">
      <div className="container">
        <div className="data">
          <div className="app-img">
            <img src={ab} alt="" />
          </div>
          <div className="app">
            <h1>Apply AI, Deep Learning and Data Sciece to solve</h1>
            <p>
              Lorem ipsum is placeholder text commonly used in the <br />{" "}
              graphic, print, and publishing industries for previewing <br />{" "}
              layouts and visual mockups.
            </p>
            <button>Learn More</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Data;
