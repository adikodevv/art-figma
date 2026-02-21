import React from "react";
import wel from "../../src/image/welcome-3 1.svg";
import wel1 from "../../src/image/welcome-3 1 (1).svg";
import wel2 from "../../src/image/welcome-3 1 (2).svg";
import wel3 from "../../src/image/welcome-3 1 (3).svg";
import wel4 from "../../src/image/welcome-3 1 (4).svg";
import wel5 from "../../src/image/Group 416.svg";
const Card = () => {
  return (
    <div id="card">
      <div className="container">
        <div className="card">
          <div className="lorem">
            <div className="win-img">
              <img src={wel} alt="" />
              <h2>Naxly as the Winners in Global Agency Awards</h2>
              <p>
                Lorem ipsum is placeholder text <br /> commonly used in print,
                and publishing industries for previewing layouts and visual
                mockups.
              </p>
            </div>
            <div className="win">
              <img src={wel1} alt="" />
              <h2>Expert Prespective Agency Awards</h2>
              <p>
                {" "}
                Lorem ipsum is placeholder text <br /> commonly used in print,
                and <br />
                publishing industries for previewing <br /> layouts and visual
                mockups.
              </p>
            </div>
            <div className="win">
              <img src={wel2} alt="" />
              <h2>Business Prespective Global Agency Awards</h2>
              <p>
                {" "}
                Lorem ipsum is placeholder text <br /> commonly used in print,
                and <br />
                publishing industries for previewing <br /> layouts and visual
                mockups.
              </p>
            </div>
            <div className="win">
              <img src={wel3} alt="" />
              <h2>Value for Results in Global Agency Awards</h2>
              <p>
                {" "}
                Lorem ipsum is placeholder text <br /> commonly used in print,
                and <br />
                publishing industries for previewing <br /> layouts and visual
                mockups.
              </p>
            </div>
            <div className="win">
              <img src={wel4} alt="" />
              <h2>Global Experience in Agency Awards</h2>
              <p>
                {" "}
                Lorem ipsum is placeholder text <br /> commonly used in print,
                and <br />
                publishing industries for previewing <br /> layouts and visual
                mockups.
              </p>
            </div>
          </div>
          <div className="and">
            <img src={wel5} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
