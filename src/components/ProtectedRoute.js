import React from "react";

const ProtectedRoute = ({ children, onSwitch }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    // Redirect back to login if no token found
    onSwitch("login");
    return null;
  }

  return children;
};

export default ProtectedRoute;
