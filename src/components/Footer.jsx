import React from "react";
import rob from "../../src/image/Group 396.svg";
import rob1 from "../../src/image/Group 72.svg";
import rob2 from "../../src/image/Group 71.svg";
import rob3 from "../../src/image/Group 71 (1).svg";
import rob4 from "../../src/image/Group 83.svg";
import rob5 from "../../src/image/Group 73.svg";

const Footer = () => {
  return (
    <div id="footer">
      <div className="container">
        <div className="footer">
          <div className="robot">
            <img src={rob} alt="" />
            <h3>Artificial Intelligence</h3>
            <p>
              Lorem ipsum is placeholder text <br /> commonly used in the
              graphic, print, and <br /> layouts and visual mockups.
            </p>
            <div className="com">
              <img src={rob1} alt="" />
              <h4>adinajkystooeva@gmail.com</h4>
            </div>
            <div className="com">
              <img src={rob2} alt="" />
              <h4>Phone:+996702126311</h4>
            </div>
            <div className="com">
              <img src={rob3} alt="" />
              <h4>Turusbekova 109/1</h4>
            </div>
          </div>
          <div className="wall">
            <div className="info">
              <h3>INFORMATION</h3>
              <h6>New Collection</h6>
              <h6>About Store</h6>
              <h6>Contact Us</h6>
              <h6>Latest News</h6>
              <h6>Our Sitemap</h6>
              <h6>Orders History</h6>
            </div>
            <div className="info">
              <h3>FOOTER MENU</h3>
              <h6>Instagram profile</h6>
              <h6>About Store</h6>
              <h6>Contact Us</h6>
              <h6>Latest News</h6>
              <h6>Our Sitemap</h6>
              <h6>Orders History</h6>
            </div>
            <div className="info">
              <h3>USEFUL LINKS</h3>
              <h6>Instagram profile</h6>
              <h6>New Collection</h6>
              <h6>Contact Us</h6>
              <h6>Latest News</h6>
              <h6>Terms & Conditions</h6>
              <h6>Purchase Theme</h6>
            </div>
          </div>
          <div className="stor">
            <h1>ABOUT THE STORE</h1>
            <p>
              Lorem ipsum is placeholder text <br /> commonly used in the
              graphic, print, and <br /> layouts and visual mockups.
            </p>
            <a href="#">www.company.com</a>
            <img src={rob4} alt="" />
          </div>
          <div className="ru">
            <img src={rob5} alt="" />
            <select>
              <option>English</option>
              <option>Russia</option>
              <option>Kyrgyz</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
