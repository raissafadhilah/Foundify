import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreatePost() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("lost");
  const [isReturned, setIsReturned] = useState(false);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Silakan login ulang");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("location", location);
    formData.append("status", status);
    formData.append("is_returned", isReturned ? 1 : 0);
    if (image) formData.append("image", image);

    setLoading(true);

    const res = await fetch("http://127.0.0.1:8000/api/posts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      body: formData,
    });

    setLoading(false);

    if (res.ok) {
      navigate("/dashboard/posts");
    } else {
      const err = await res.json();
      alert(err.message || "Gagal membuat postingan");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl border shadow-lg p-8 animate-fade-in-up">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Create Post</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title */}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nama Barang"
          className="w-full border px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary transition"
          required
        />

        {/* Status */}
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary transition"
        >
          <option value="lost">Hilang</option>
          <option value="found">Ditemukan</option>
        </select>

        {/* Location */}
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Lokasi"
          className="w-full border px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary transition"
          required
        />

        {/* Description */}
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Deskripsi"
          className="w-full border px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary transition"
          rows={4}
          required
        />

        {/* Image Upload */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-600">Upload Foto</label>
          <input
            type="file"
            onChange={handleImageChange}
            className="w-full"
          />
          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="mt-4 w-full h-64 object-cover rounded-xl border shadow-sm transition-transform hover:scale-105"
            />
          )}
        </div>

        {/* Submit Button */}
        <button
          disabled={loading}
          className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
        >
          {loading ? "Posting..." : "Publish"}
        </button>
      </form>

      {/* Tailwind Animations */}
      <style>
        {`
          @keyframes fadeUp {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in-up { animation: fadeUp 0.8s ease-out forwards; }
        `}
      </style>
    </div>
  );
}
