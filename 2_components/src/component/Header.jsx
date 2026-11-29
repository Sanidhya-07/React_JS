import React from "react";

//Header component
const Header = () => {
  return (
    <header>

      <h1>Welcome to My Website</h1>

      <nav>
        <li style={{display: "inline", marginRight: "10px"}}>
          <a href="#Home"> Home </a>
        </li>

        <li style={{display: "inline", marginRight: "10px"}}>
          <a href="#About">About</a>
        </li>

        <li style={{display: "inline", marginRight: "10px"}}>
          <a href="#Contact">Contact</a>
        </li>
      </nav>
    </header>
  );
};

export default Header;
