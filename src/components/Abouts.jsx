import React from 'react'
import Layout from '../Dashboard/Layout'
const Abouts = () => {
  return (
    <Layout>
    <div style={container}>
      <h1>About This Project</h1>

      <p style={text}>
        This is a React Dashboard application where you can manage users, tasks,
        and track your daily productivity with charts and statistics.
      </p>

      <div style={card}>
        <img
          height="100px"
          width="100px"
          src="https://img.freepik.com/premium-photo/banking-joy-indian-employee-smiling-camera_1077802-108017.jpg"
          alt="profile"
          style={img}
        />

        <div>
          <h2>Tarun Maurya</h2>
          <p>Fullstack Developer (React.js)</p>
          <p>
            Passionate about building modern web applications, dashboards,
            and learning new technologies like MERN Stack and Ethical Hacking.
          </p>
        </div>
      </div>
    </div>
    </Layout>
  );
};

const container = {
  padding: "40px",
  textAlign: "center",
};

const text = {
  maxWidth: "600px",
  margin: "auto",
  marginBottom: "30px",
};

const card = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "20px",
  background: "#f5f5f5",
  padding: "20px",
  borderRadius: "10px",
};

const img = {
  borderRadius: "50%",
};

export default Abouts;
