import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    api.post(
      "/auth/logout",
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      }
    );

    // Clear user session or token
    localStorage.removeItem("token");
    // Redirect to login page
    navigate("/pizzaria/login");
  }, [navigate]);

  return (
    <div>
      <h1>Logging out...</h1>
    </div>
  );
};

export default Logout;
