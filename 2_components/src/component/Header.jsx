import React from "react";

//Header component
const Header = () => {
  return (
    <header>
      <h1>Welcome to My Website</h1>
      <nav>
        <li>
          <a href="#Home"> Home </a>
        </li>

        <li>
          <a href="#About">About</a>
        </li>

        <li>
          <a href="#Contact">Contact</a>
        </li>
      </nav>
    </header>
  );
};

export default Header;
