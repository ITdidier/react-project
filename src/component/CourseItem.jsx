import React, { useState } from "react";

function CourseItems() {
  // useState holds list of React course topics
  const [courses] = useState([
    {
      title: "Introduction to React",
      details: [
        "What is React and why use it",
        "Virtual DOM concept",
        "Setting up a React environment",
        "Folder structure and project setup",
        "JSX (JavaScript XML) syntax",
      ],
    },
    {
      title: "React Components",
      details: [
        "Functional vs Class Components",
        "Props and data passing",
        "Component composition and reusability",
        "Rendering lists with .map()",
        "Conditional rendering",
      ],
    },
    {
      title: "State and Hooks",
      details: [
        "Understanding state",
        "useState, useEffect, useRef, useContext",
        "Custom hooks",
      ],
    },
    {
      title: "React Router",
      details: [
        "Setting up react-router-dom",
        "Routes and navigation",
        "Dynamic and nested routes",
        "Protected routes (auth-based)",
      ],
    },
    {
      title: "State Management",
      details: [
        "Context API",
        "Redux and Redux Toolkit",
        "Zustand / Recoil",
      ],
    },
    {
      title: "Forms and Input Handling",
      details: [
        "Controlled and uncontrolled components",
        "Form validation",
        "React Hook Form / Formik",
      ],
    },
    {
      title: "API Integration",
      details: [
        "Fetching data using fetch or axios",
        "CRUD operations",
        "Error handling and loading states",
      ],
    },
    {
      title: "Styling in React",
      details: [
        "CSS Modules",
        "Tailwind CSS",
        "Styled Components",
        "Material UI",
        "Framer Motion",
      ],
    },
    {
      title: "Performance Optimization",
      details: [
        "React.memo, useMemo, useCallback",
        "Lazy loading and code splitting",
        "Virtualization (react-window)",
      ],
    },
    {
      title: "Testing and Deployment",
      details: [
        "Testing with Jest and React Testing Library",
        "Production build",
        "Deploying to Vercel or Netlify",
      ],
    },
    {
      title: "Project & Best Practices",
      details: [
        "Folder structure and organization",
        "Reusable components",
        "Environment variables (.env)",
        "Accessibility and error boundaries",
        "Version control with Git & GitHub",
      ],
    },
  ]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>⚛️ React Course Items in Software Development</h1>

      <div style={styles.grid}>
        {courses.map((course, index) => (
          <div key={index} style={styles.card}>
            <h2 style={styles.cardTitle}>{course.title}</h2>
            <ul style={styles.list}>
              {course.details.map((item, i) => (
                <li key={i} style={styles.listItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// Simple inline styling
const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f5f7fa",
    padding: "40px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#1a237e",
    marginBottom: "30px",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
    width: "100%",
    maxWidth: "1100px",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    padding: "20px",
    transition: "transform 0.2s",
  },
  cardTitle: {
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "#3f51b5",
  },
  list: {
    listStyleType: "disc",
    paddingLeft: "20px",
  },
  listItem: {
    marginBottom: "6px",
    color: "#333",
    fontSize: "15px",
  },
};

export default CourseItems;
