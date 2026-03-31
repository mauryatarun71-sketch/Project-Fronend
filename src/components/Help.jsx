import { useState } from "react";
import React from "react";
import Layout from "../Dashboard/Layout";

const Help = () => {
  const [open, setOpen] = useState(null);

  const faqs = [
    {
      question: "How to add a task?",
      answer: "Click on Add Task button and enter your task details.",
    },
    {
      question: "How to delete a task?",
      answer: "Click on delete icon next to the task.",
    },
    {
      question: "How to mark task as complete?",
      answer: "Click on checkbox to mark it as completed.",
    },
    {
      question: "How to track progress?",
      answer: "Go to dashboard to see charts and statistics.",
    },
  ];

  return (
    <Layout>
    <div style={container}>
      <h1>Help & Support</h1>

      {faqs.map((item, index) => (
        <div key={index} style={faqBox}>
          <div
            style={question}
            onClick={() => setOpen(open === index ? null : index)}
          >
            {item.question}
          </div>

          {open === index && <div style={answer}>{item.answer}</div>}
        </div>
      ))}
    </div>
    </Layout>
  );
};

const container = {
  padding: "40px",
  maxWidth: "600px",
  margin: "auto",
};

const faqBox = {
  marginBottom: "15px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  padding: "10px",
};

const question = {
  fontWeight: "bold",
  cursor: "pointer",
};

const answer = {
  marginTop: "10px",
  color: "#555",
};

export default Help;