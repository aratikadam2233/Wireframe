import React from "react";
import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <h2>My React App</h2>
      <nav>
        <button>Home</button>
        <button>About</button>
        <button>Contact</button>
      </nav>
    </header>
  );
};

export default Header;