import React from "react";
import "../index.css"; 

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="spinner"></div>
      <p>Loading products...</p>
    </div>
  );
};

export default Loader;
