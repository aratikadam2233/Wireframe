import React, { useState } from "react";
import styles from "./Content.module.css";

const Content = () => {
  const [page, setPage] = useState("Home");

  return (
    <main className={styles.content}>
      <h1>{page} Page</h1>

      <div>
        <button onClick={() => setPage("Home")}>Home</button>
        <button onClick={() => setPage("About")}>About</button>
        <button onClick={() => setPage("Contact")}>Contact</button>
      </div>

      <p>This is {page} content section.</p>
    </main>
  );
};

export default Content;