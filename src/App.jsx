import { useState } from "react";
import "./App.css";

import AdminPannel from "./AdminPannel";
import SongsList from "./SongsList";

function App() {
  const [page, setPage] = useState("upload");

  return (
    <div className="App">
      {/* 🔝 NAVBAR */}
      <div style={styles.navbar}>
        <h2 style={{ margin: 0 }}>🎵 Admin Dashboard</h2>

        <div style={styles.navButtons}>
          <button
            onClick={() => setPage("upload")}
            style={{
              ...styles.button,
              background: page === "upload" ? "black" : "#ddd",
              color: page === "upload" ? "white" : "black",
            }}
          >
            Upload
          </button>

          <button
            onClick={() => setPage("songs")}
            style={{
              ...styles.button,
              background: page === "songs" ? "black" : "#ddd",
              color: page === "songs" ? "white" : "black",
            }}
          >
            Songs
          </button>
        </div>
      </div>

      {/* 📄 PAGE SWITCH */}
      <div style={{ marginTop: 20 }}>
        {page === "upload" ? <AdminPannel /> : <SongsList />}
      </div>
    </div>
  );
}

export default App;

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    borderBottom: "1px solid #ddd",
  },
  navButtons: {
    display: "flex",
    gap: 10,
  },
  button: {
    padding: "8px 16px",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
};