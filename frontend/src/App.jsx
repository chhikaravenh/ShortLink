import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css"; // We'll create this file

export default function App() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminId, setAdminId] = useState("");
  const [urls, setUrls] = useState([]);

  const ADMIN_SECRET = "admin123"; // Change before deploying!
  const API_BASE = "http://localhost:5000"; // Change when deploying

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!originalUrl) return alert("Enter a URL");

    try {
      const res = await axios.post(`${API_BASE}/shorten`, { original_url: originalUrl });
      setShortUrl(res.data.shortUrl);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdminLogin = () => {
    if (adminId === ADMIN_SECRET) {
      setIsAdmin(true);
    } else {
      alert("Invalid Admin ID");
    }
  };

  useEffect(() => {
    if (isAdmin) {
      axios.get(`${API_BASE}/api/admin/urls`)
        .then(res => setUrls(res.data))
        .catch(err => console.error(err));
    }
  }, [isAdmin]);

  return (
    <div className="container">
      <h1 className="title">🔗 URL Shortener</h1>

      {!isAdmin && (
        <>
          <form className="url-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter a long URL"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
            />
            <button type="submit">Shorten</button>
          </form>

          <br />

          {shortUrl && (
            <div className="result-box">
              <p>Short URL:</p>
              <a href={shortUrl} target="_blank" rel="noopener noreferrer">{shortUrl}</a>
            </div>
          )}

          <div className="admin-login">
            <input
              type="password"
              placeholder="Enter Admin ID"
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
            />
            <button onClick={handleAdminLogin}>Login as Admin</button>
          </div>
        </>
      )}

      {isAdmin && (
        <div className="admin-panel">
          <h2>📊 Admin Panel</h2>
          <button className="back-btn" onClick={() => setIsAdmin(false)}>← Back to User View</button>
          <table>
            <thead>
              <tr>
                <th>Short Code</th>
                <th>Original URL</th>
                <th>Visits</th>
              </tr>
            </thead>
            <tbody>
              {urls.map((url) => (
                <tr key={url._id}>
                  <td>{url.short_code}</td>
                  <td>
                    <a href={url.original_url} target="_blank" rel="noopener noreferrer">
                      {url.original_url}
                    </a>
                  </td>
                  <td>{url.visit_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
