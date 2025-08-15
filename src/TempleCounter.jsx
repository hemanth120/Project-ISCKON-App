import React, { useState, useEffect } from "react";
import "./App.css";
import flute from "./krishna.png";
import peacockFeather from "./pea.png";
import newLogo from "./peacock.png";

const apiUrl = import.meta.env.VITE_API_URL;

export default function TempleCounter() {
  const [data, setData] = useState({
    inCount: 0,
    outCount: 0,
    present: 0,
    totalVisited: 0,
    lastUpdated: ""
  });
  const [history, setHistory] = useState([]);


  const fetchData = async () => {
   
    try {
      const res = await fetch(`${apiUrl}/api/temple-count`);
      const result = await res.json();
      const now = new Date();
      const timestamp = now.toLocaleTimeString();

      setData({
        inCount: result.inCount,
        outCount: result.outCount,
        present: result.inCount - result.outCount,
        totalVisited: result.totalVisited,
        lastUpdated: timestamp
      });

      if (now.getMinutes() % 30 === 0 && now.getSeconds() === 0) {
        const lastEntry = history[history.length - 1];
        if (!lastEntry || lastEntry.timestamp !== timestamp) {
          setHistory(hist => [
            ...hist,
            {
              timestamp,
              inCount: result.inCount,
              outCount: result.outCount,
              present: result.inCount - result.outCount,
              totalVisited: result.totalVisited
            }
          ]);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 1000);
    return () => clearInterval(interval);
  }, [history]);

  // Add falling icons once
  useEffect(() => {
    const container = document.querySelector(".container");
    const icons = [
      { src: flute, count: 7 },
      { src: peacockFeather, count: 7 },
      { src: newLogo, count: 7 }
    ];

    icons.forEach(icon => {
      for (let i = 0; i < icon.count; i++) {
        const img = document.createElement("img");
        img.src = icon.src;
        img.className = "floating-icon falling";
        img.style.left = `${Math.random() * 95}%`;
        img.style.width = `${40 + Math.random() * 40}px`;
        img.style.animationDuration = `${15 + Math.random() * 10}s`;
        img.style.animationDelay = `${Math.random() * 15}s`;
        container.appendChild(img);
      }
    });
  }, []);

  return (
    <div className="container">
      {/* Header */}
      <div className="header card-bg">
        <h1 className="title">ISCKON Krishna Janmashtami Temple</h1>
        <h2 className="subtitle">Visitor Dashboard</h2>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card card-bg">
          <div className="stat-label">Entered</div>
          <div className="stat-value">{data.inCount}</div>
          <div className="stat-icon">🚪</div>
        </div>
        <div className="stat-card card-bg">
          <div className="stat-label">Exited</div>
          <div className="stat-value">{data.outCount}</div>
          <div className="stat-icon">👣</div>
        </div>
        <div className="stat-card highlight card-bg">
          <div className="stat-label">Present</div>
          <div className="stat-value">{data.present}</div>
          <div className="stat-icon">🙏</div>
        </div>
        <div className="stat-card card-bg">
          <div className="stat-label">Total Visitors</div>
          <div className="stat-value">{data.totalVisited}</div>
          <div className="stat-icon">🪷</div>
        </div>
      </div>

      <div className="update-time card-bg">Last updated: {data.lastUpdated}</div>

      {/* History */}
      <div className="history-section card-bg">
        <h3>Visitor History (30 min intervals)</h3>
        <div className="history-table">
          <div className="table-header">
            <div>Time</div>
            <div>In</div>
            <div>Out</div>
            <div>Present</div>
            <div>Total</div>
          </div>
          {history.slice().reverse().map((entry, idx) => (
            <div className="table-row" key={idx}>
              <div>{entry.timestamp}</div>
              <div>{entry.inCount}</div>
              <div>{entry.outCount}</div>
              <div>{entry.present}</div>
              <div>{entry.totalVisited}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="footer card-bg">
        <p>🙏Hare Krishna Hare Krishna, Krishna Krishna Hare Hare👣🪷</p>
      </div>
    </div>
  );
}
