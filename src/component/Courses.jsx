import React, { useState } from "react";

function Courses() {
  // List of subjects using useState
  const [subjects, setSubjects] = useState([
    "Programming Fundamentals",
    "Web Development",
    "Database Management Systems",
    "Data Structures and Algorithms",
    "Object-Oriented Programming",
    "Computer Networks",
    "Operating Systems",
    "Software Engineering",
    "Mobile App Development",
    "Cloud Computing",
    "Computerskills",
    "Artificial Intelligence",
  ]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📚 courses in Software Development</h1>
      <ul style={styles.list}>
        {subjects.map((subject, index) => (
          <li key={index} style={styles.item}>
            {subject}
          </li>
        ))}
      </ul>
      <div>
        
      </div>
    </div>
  );
}

// Inline styles for simplicity
const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f0f4f8",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px",
  },
  title: {
    fontSize: "26px",
    marginBottom: "20px",
    color: "#1a237e",
  },
  list: {
    listStyleType: "none",
    padding: 0,
    width: "80%",
    maxWidth: "600px",
  },
  item: {
    backgroundColor: "white",
    marginBottom: "10px",
    padding: "12px 18px",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    fontSize: "18px",
    color: "#333",
  },
};

export default Courses;
