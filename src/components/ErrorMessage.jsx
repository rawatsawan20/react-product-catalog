import React from "react";
import "../index.css"; 

const ErrorMessage = ({ message }) => {
  return (
    <div className="error-alert">
      <span className="error-icon">⚠️</span>
      <p>{message}</p>
    </div>
  );
};

export default ErrorMessage;
