import React from "react";
import "./App.css";

import Header from "./Component/Header";
import Footer from "./Component/Footer";
import Sidebar from "./Component/Sidebar";
import Content from "./Component/Content";

function App() {
  return (
    <div className="container">
      <Header />

      <div className="body">
        <Sidebar />
        <Content />
      </div>

      <Footer />
    </div>
  );
}

export default App;