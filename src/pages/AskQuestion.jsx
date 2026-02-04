import React, { useState } from "react";

const AskQuestion = () => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Me prashna doctor ki pampabadindi: " + query);
    setQuery("");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>Ask a Free Health Question</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Type your health concern here..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            width: "100%",
            height: "150px",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
          required
        />
        <button
          type="submit"
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            backgroundColor: "#2196F3",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Submit Question
        </button>
      </form>
    </div>
  );
};

export default AskQuestion;
