import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
  const [longUrl, setLongUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [shortenedUrl, setShortenedUrl] = useState("");
  const [targetUrl, setTargetUrl] = useState("");

  function handleShorten(e) {
    e.preventDefault();
    if (!longUrl.trim()) return;

    let code = shortCode.trim();
    if (!code) {
      code = Math.random().toString(36).substring(2, 8);
    }

    setShortenedUrl(`https://cpt405.co/${code}`);
    setTargetUrl(longUrl.trim());
  }

  return (
    <div>
      <h1>Link Shrinker</h1>
      <form onSubmit={handleShorten}>
        <label>Long URL:</label>
        <input
          type="url"
          placeholder="https://react.dev/learn/reusing-logic-with-custom-hooks"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          required
        />

        <label>Enter short code:</label>
        <input
          type="text"
          placeholder="react101"
          value={shortCode}
          onChange={(e) => setShortCode(e.target.value)}
        />

        <button type="submit">Shorten</button>
      </form>

      {shortenedUrl && (
        <div className="result-box">
          <h3>Short URL</h3>
          <a href={targetUrl} target="_blank" rel="noreferrer">
            {shortenedUrl}
          </a>
        </div>
      )}
    </div>
  );
}

function About() {
  return (
    <div className="about-section">
      <h1>About us</h1>
      <p>
        Link Shrinker is a React application built for CPIT-405 (Internet
        Applications) at King Abdulaziz University.
      </p>
      <p>
        It shortens long URLs into concise shareable links and supports custom
        short codes using React state management and React Router.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About us</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
