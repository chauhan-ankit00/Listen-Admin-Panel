import React, { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function SongsList() {
  const [songs, setSongs] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchSongs();
    fetchCategories();
  }, []);

  const fetchSongs = async () => {
    const { data, error } = await supabase
      .from("songs_with_category")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) setSongs(data);
  };

  const fetchCategories = async () => {
    const { data } = await supabase.from("categories").select("*");
    setCategories(data || []);
  };

  // 🗑 DELETE SONG
  const deleteSong = async (id) => {
    const confirmDelete = window.confirm("Delete this song?");
    if (!confirmDelete) return;

    await supabase.from("songs").delete().eq("id", id);
    fetchSongs();
  };

  // ✏️ UPDATE CATEGORY
  const updateCategory = async (songId, newCategoryId) => {
    // delete old relation
    await supabase
      .from("song_categories")
      .delete()
      .eq("song_id", songId);

    // insert new
    await supabase.from("song_categories").insert({
      song_id: songId,
      category_id: newCategoryId,
    });

    fetchSongs();
  };

  return (
    <div style={styles.container}>
      <h2>🎵 All Songs</h2>

      {songs.map((song) => (
        <div key={song.id} style={styles.card}>
          <img src={song.image_url} style={styles.image} />

          <div style={{ flex: 1 }}>
            <h4>{song.title}</h4>
            <p>{song.artist}</p>

            <audio controls style={{ width: "100%" }}>
              <source src={song.audio_url} />
            </audio>

            <p>
              <b>Category:</b> {song.category}
            </p>

            {/* Category Edit */}
            <select
              onChange={(e) =>
                updateCategory(song.id, e.target.value)
              }
              defaultValue=""
            >
              <option value="">Change Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => deleteSong(song.id)}
            style={styles.deleteBtn}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 800,
    margin: "40px auto",
    display: "flex",
    flexDirection: "column",
    gap: 15,
  },
  card: {
    display: "flex",
    gap: 15,
    padding: 10,
    border: "1px solid #ddd",
    borderRadius: 10,
    alignItems: "center",
  },
  image: {
    height: 80,
    width: 80,
    objectFit: "cover",
    borderRadius: 8,
  },
  deleteBtn: {
    background: "red",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: 6,
    cursor: "pointer",
  },
};