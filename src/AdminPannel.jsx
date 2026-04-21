import React, { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function AdminPannel() {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [image, setImage] = useState(null);
  const [audio, setAudio] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(false); // ✅ NEW

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const { data, error } = await supabase.from("categories").select("*");
    if (!error) setCategories(data);
  };

  const uploadFile = async (file, bucket) => {
    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from(bucket)
      .upload(fileName, file);

    if (error) {
      console.error("Upload error:", error);
      return null;
    }

    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  const handleSubmit = async () => {
    if (!title || !artist || !image || !audio || !selectedCategory) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true); // ✅ START LOADING

    try {
      // Upload files
      const imageUrl = await uploadFile(image, "images");
      const audioUrl = await uploadFile(audio, "songs");

      if (!imageUrl || !audioUrl) {
        alert("Upload failed");
        setLoading(false);
        return;
      }

      // Insert song
      const { data: song, error: songError } = await supabase
        .from("songs")
        .insert({
          title,
          artist,
          image_url: imageUrl,
          audio_url: audioUrl,
        })
        .select()
        .single();

      if (songError) {
        console.error(songError);
        alert("Error saving song");
        setLoading(false);
        return;
      }

      // Insert category relation
      await supabase.from("song_categories").insert({
        song_id: song.id,
        category_id: selectedCategory,
      });

      alert("✅ Song uploaded successfully!");

      // Reset form
      setTitle("");
      setArtist("");
      setImage(null);
      setAudio(null);
      setSelectedCategory("");
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }

    setLoading(false); // ✅ STOP LOADING
  };

  return (
    <div style={styles.container}>
      <h2>🎵 Admin Upload Panel</h2>

      <input
        placeholder="Song Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={styles.input}
      />

      <input
        placeholder="Artist Name"
        value={artist}
        onChange={(e) => setArtist(e.target.value)}
        style={styles.input}
      />

      <label>Upload Image</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
      />

      {image && (
        <img
          src={URL.createObjectURL(image)}
          alt="preview"
          style={{ height: 100, marginTop: 10 }}
        />
      )}

      <label>Upload Audio</label>
      <input
        type="file"
        accept="audio/*"
        onChange={(e) => setAudio(e.target.files[0])}
      />

      {audio && (
        <audio controls style={{ marginTop: 10 }}>
          <source src={URL.createObjectURL(audio)} />
        </audio>
      )}

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={styles.input}
      >
        <option value="">Select Category</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      <button
        onClick={handleSubmit}
        style={{
          ...styles.button,
          opacity: loading ? 0.6 : 1,
          cursor: loading ? "not-allowed" : "pointer",
        }}
        disabled={loading}
      >
        {loading ? "Uploading..." : "Upload Song"}
      </button>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 400,
    margin: "50px auto",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  input: {
    padding: 10,
    borderRadius: 6,
    border: "1px solid #ccc",
  },
  button: {
    padding: 12,
    background: "black",
    color: "white",
    border: "none",
    borderRadius: 6,
  },
};