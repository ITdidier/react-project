import React, { useState } from "react";

function Home() {
  // useState to store input value and displayed name
  const [name, setName] = useState("");
  const [displayName, setDisplayName] = useState("");

  // When button is clicked
  const handleClick = () => {
    setDisplayName(name); // show the name below
    setName(""); // clear the input
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📝 Enter Your Name</h1>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type your name..."
        style={styles.input}
      />

      <button onClick={handleClick} style={styles.button}>
        Show Name
      </button>

      {/* Displayed name */}
      {displayName && (
        <div style={styles.result}>
          <h2>Hello, {displayName}! 👋</h2>
        </div>
      )}
    </div>
  );
}

// Simple inline styles
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f0f4f8",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "24px",
    marginBottom: "20px",
    color: "#1a237e",
  },
  input: {
    padding: "10px",
    width: "250px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "10px",
    fontSize: "16px",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#3f51b5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  result: {
    marginTop: "30px",
    fontSize: "22px",
    color: "#2e7d32",
  },
};

export default Home;
