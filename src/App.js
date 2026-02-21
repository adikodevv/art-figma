import React from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import Data from "./components/Data";
import Card from "./components/Card";
import About from "./components/About";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Header />
      <Home />
      <Data />
      <Card />
      <About />
      <Footer />
    </div>
  );
};

export default App;
