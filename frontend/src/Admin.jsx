import { useEffect, useState } from "react";
import axios from "axios";

export default function Admin() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/urls")
      .then(res => setUrls(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Panel - All URLs</h2>
      <table border="1" cellPadding="5">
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
              <td><a href={url.original_url} target="_blank">{url.original_url}</a></td>
              <td>{url.visit_count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
