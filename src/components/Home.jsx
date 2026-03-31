import React from 'react'

import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
    <div className="container-fluid" style={{background:"rgb(234, 238, 243)" ,height:"600px"}}>
      <div className="row">
        <div className="col-sm-12">
          <div style={container}>
      {/* Hero Section */}
      <h1 style={heading}>Welcome to Todo Dashboard 🚀</h1>
      <p style={subtext}>
        Manage your daily tasks, track progress, and boost productivity easily.
      </p>

      <div style={btnBox}>
        <Link to="/dashboard" style={btn}>Go to Dashboard</Link>
        <Link to="/help" style={btnOutline}>Help</Link>
      </div>

      {/* Features Section */}
      <div style={features}>
        <div style={card}>
          <h3>📋 Manage Tasks</h3>
          <p>Add, edit and delete your daily tasks.</p>
        </div>

        <div style={card}>
          <h3>📊 Track Progress</h3>
          <p>Visualize your productivity with charts.</p>
        </div>

        <div style={card}>
          <h3>🎯 Achieve Goals</h3>
          <p>Set targets and complete them on time.</p>
        </div>
      </div>
    </div>a
        </div>
      </div>
    </div>
    </>
  );
};

/* Styles */
const container = {
  padding: "40px",
  textAlign: "center",
};

const heading = {
  fontSize: "32px",
  marginBottom: "10px",
};

const subtext = {
  color: "#555",
  marginBottom: "20px",
};

const btnBox = {
  marginBottom: "30px",
};

const btn = {
  padding: "10px 20px",
  marginRight: "10px",
  background: "#4CAF50",
  color: "#fff",
  textDecoration: "none",
  borderRadius: "5px",
};

const btnOutline = {
  padding: "10px 20px",
  border: "1px solid #4CAF50",
  color: "#4CAF50",
  textDecoration: "none",
  borderRadius: "5px",
};

const features = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
  flexWrap: "wrap",
};

const card = {
  width: "200px",
  padding: "20px",
  background: "#f5f5f5",
  borderRadius: "10px",
};

export default Home;
