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
    lastUpdated: "",
  });
  const [history, setHistory] = useState([]);
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");

  // Fetch live count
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
        lastUpdated: timestamp,
      });
    } catch (err) {
      console.error("Error fetching live count:", err);
    }
  };

  // Fetch full history from DB
  const fetchHistory = async () => {
    try {
      const res = await fetch(`${apiUrl}/api/temple-history`);
      const result = await res.json();
      setHistory(result);
      setFilteredHistory(result);
    } catch (err) {
      console.error("Error fetching history:", err);
    }
  };

  useEffect(() => {
    fetchData();
    fetchHistory();
    const interval = setInterval(fetchData, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle date change for filtering
  const handleDateChange = (e) => {
    const selected = e.target.value;
    setSelectedDate(selected);

    if (!selected) {
      setFilteredHistory(history);
      return;
    }

    const filtered = history.filter((entry) =>
      entry.date.startsWith(selected)
    );
    setFilteredHistory(filtered);
  };

  // Floating icons effect
  useEffect(() => {
    const overlay = document.querySelector(".logo-overlay");
    const icons = [
      { src: flute, count: 7 },
      { src: peacockFeather, count: 7 },
      { src: newLogo, count: 7 },
    ];

    icons.forEach((icon) => {
      for (let i = 0; i < icon.count; i++) {
        const img = document.createElement("img");
        img.src = icon.src;
        img.className = "floating-icon falling";
        img.style.left = `${Math.random() * 95}%`;
        img.style.width = `${40 + Math.random() * 40}px`;
        img.style.animationDuration = `${15 + Math.random() * 10}s`;
        img.style.animationDelay = `${Math.random() * 15}s`;
        overlay.appendChild(img);
      }
    });
  }, []);

  return (
    <div className="container">
      {/* Logo Overlay */}
      <div className="logo-overlay" />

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

      {/* Update Time */}
      <div className="update-time card-bg">
        Last updated: {data.lastUpdated}
      </div>

      {/* Date Filter */}
      <div className="filter-section card-bg">
        <label htmlFor="dateFilter">Filter by Date: </label>
        <input
          id="dateFilter"
          type="date"
          value={selectedDate}
          onChange={handleDateChange}
        />
      </div>

      {/* History Section */}
      <div className="history-section card-bg">
        <h3>Visitor History</h3>
        <div className="history-table-wrapper">
          <div className="history-table">
            <div className="table-header">
              <div>Date</div>
              <div>Time</div>
              <div>In</div>
              <div>Out</div>
              <div>Present</div>
              <div>Total</div>
            </div>
            {filteredHistory.length > 0 ? (
              filteredHistory
                .slice()
                .reverse()
                .map((entry, idx) => (
                  <div className="table-row" key={idx}>
                    <div>{entry.date}</div>
                    <div>{entry.time}</div>
                    <div>{entry.inCount}</div>
                    <div>{entry.outCount}</div>
                    <div>{entry.present}</div>
                    <div>{entry.totalVisited}</div>
                  </div>
                ))
            ) : (
              <div className="no-data">No data for this date</div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="footer card-bg">
        <p>🙏Hare Krishna Hare Krishna, Krishna Krishna Hare Hare👣🪷</p>
      </div>
    </div>
  );
}
