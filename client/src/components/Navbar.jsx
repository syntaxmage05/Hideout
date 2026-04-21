import React from "react";
import homeLogo from "../assets/logo.jpeg";

function Navbar() {
  return (
    <>
      <div id="toolbar">
        <img src={homeLogo} alt="logo" className="icon" />
        <h1>Hideout</h1>
      </div>
    </>
  );
}

export default Navbar;
