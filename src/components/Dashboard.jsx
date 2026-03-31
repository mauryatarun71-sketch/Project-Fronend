
import Layout from '../Dashboard/Layout'
import { HiUsers } from "react-icons/hi";
import { FaTasks } from "react-icons/fa";
import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { RadialBarChart, RadialBar } from "recharts";

const Dashboard = () => {
  const deta = [
    { time: "9 AM", work: 2 },
    { time: "10 AM", work: 5 },
    { time: "11 AM", work: 3 },
    { time: "12 PM", work: 6 },
  ];
  const d1 = [{ name: "Progress", value: 60 }];
  return (
    <>
      <Layout>
        <div className="row " style={{ display: "flex", gap: "10px", flexWrap: "nowrap" }}>
          <div className="col-sm-8">
            <div className="row  p-3" style={{ display: "flex", gap: "10px", flexWrap: "nowrap" }}>
              <div className="col-sm-6 border rounded-3  bg-light">
                <HiUsers className='fs-1 border rounded-3' /> <br />
                <p>Users</p>
                <span><b className='fs-1 me-5'>3,782</b><span className='ms-5 text-success border rounded-3 '>11.01%</span></span>

              </div>
              <div className="col-sm-6 border rounded-3  bg-light">
                <FaTasks className='fs-1 border rounded-3' /> <br />
                <p>Tasks</p>
                <span><b className='fs-1 me-5'>5,672</b><span className='ms-5 text-danger border rounded-3 '>9.01%</span></span>

              </div>
            </div>
            <div className="row-fluid ">
              <div className="col-sm-12 bg-light  border rounded-3 ">
                <LineChart width={500} height={300} data={deta}>
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <CartesianGrid stroke="#ccc" />
                  <Line type="monotone" dataKey="work" stroke="#8884d8" />
                </LineChart>
              </div>
            </div>
          </div>
          <div className="col-sm-4 border rounded-3 bg-light">
            <RadialBarChart width={270} height={300} innerRadius="70%" outerRadius="90%" data={d1}>
              <RadialBar dataKey="value" fill="#82ca9d" />
            </RadialBarChart>
            <h2 className='text-center text-danger'>75.09%</h2>
            <p className='text-center'>You earn $3287 today, it's higher than last month. Keep up your good work!</p>
          </div>
        </div>
        <div className="row">
          <div className="col-sm-12 border rounded-3">

          </div>
        </div>
      </Layout>
    </>
  )
}

export default Dashboard
