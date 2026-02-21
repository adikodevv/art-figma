import Reart from "react";
import art from "../image/Group 396.svg";

const Header = () => {
  return (
    <div id="header">
      <div className="container">
        <div className="header">
          <div className="art-img">
            <img src={art} alt="" />
            <div className="art-a">
              <a href="#">Artificial Intelligence</a>
            </div>
          </div>
          <div className="art">
            <h4>Home</h4>
            <h4>About</h4>
            <h4>Services</h4>
            <h4>Blog</h4>
            <h4>Contact</h4>
          </div>
          <button>Sign In</button>
        </div>
      </div>
    </div>
  );
};

export default Header;
