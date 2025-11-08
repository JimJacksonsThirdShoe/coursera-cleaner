import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const cleanText = () => {
    let cleaned = input;

    // Remove the full Coursera integrity message
    cleaned = cleaned.replace(
      /You are a helpful AI assistant[\s\S]*?Please feel free to use me on other pages to study course materials or research related topics\./gi,
      ""
    );

    // Remove leftover extra newlines
    cleaned = cleaned.replace(/\n{2,}/g, "\n\n");

    setOutput(cleaned.trim());
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
  };

  const copyOutput = () => {
    if (output.trim() === "") {
      alert("⚠️ No output to copy!");
      return;
    }
    navigator.clipboard.writeText(output);
    alert("✅ Output copied to clipboard!");
  };

  return (
    <div className="App">
      <h1>🧹 Coursera Cleaner</h1>
      <p className="subtitle">
        Paste your Coursera text below and remove the integrity message instantly.
      </p>

      <textarea
        placeholder="Paste your text here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      ></textarea>

      <div className="buttons">
        <button className="clean-btn" onClick={cleanText}>
          Clean Text
        </button>
        <button className="clear-btn" onClick={clearAll}>
          Clear All
        </button>
      </div>

      <h2>📄 Cleaned Output:</h2>
      <textarea
        placeholder="Your cleaned text will appear here..."
        value={output}
        readOnly
      ></textarea>

      <button className="copy-btn" onClick={copyOutput}>
        Copy Output
      </button>
    </div>
  );
}

export default App;
