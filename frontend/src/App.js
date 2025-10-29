import React, { useState } from "react";
import "./styles.css";

function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      setResults(data.summaries || []);
    } catch (error) {
      console.error("Search error:", error);
      alert("Error contacting backend. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>AI Research Companion (Demo)</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter your research topic..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <div className="loader"></div>}

      <div className="results">
        {results.length > 0 && <h2>Search Results</h2>}
        {results.map((item, index) => (
          <div key={index} className="result-card">
            <strong>{item.title}</strong>
            <p>{item.summary}</p>
            <p><em>{item.takeaways?.join(", ")}</em></p>
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              Source
            </a>
          </div>
        ))}
      </div>

      <footer>© 2025 AI Research Companion Demo<br />
       <span className="credits">
    Developed by <strong>Anjali Thripati</strong> and <strong>Yashwanth Gandham</strong>
  </span>
      </footer>
    </div>
  );
}

export default App;
