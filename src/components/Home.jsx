import React from "react";
import svg from "../../src/image/9 1.svg";
import gro from "../../src/image/Group 400.svg";
import gro1 from "../../src/image/Group 401.svg";
import gro2 from "../../src/image/Group 402.svg";
import gro3 from "../../src/image/Group 403.svg";

const Home = () => {
  return (
    <div id="home">
      <div className="container">
        <div className="home">
          <div className="next">
            <h5>NEXT GENARETION PLATFORM</h5>
            <h1>
              Artificial intelligence <br />& Syber security
            </h1>
            <p>
              Lorem ipsum is placeholder text commonly used in the graphic,{" "}
              <br />
              print, and publishing industries for previewing layouts and <br />{" "}
              visual mockups.
            </p>
            <button>Get Started</button>
            <button>Watch Video</button>
          </div>
          <div className="nen-img">
            <img src={svg} alt="" />
          </div>
        </div>
        <div className="logo">
          <img src={gro} alt="" />
          <img src={gro1} alt="" />
          <img src={gro2} alt="" />
          <img src={gro3} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Home;
