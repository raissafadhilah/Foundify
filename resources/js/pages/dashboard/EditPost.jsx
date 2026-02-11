import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    status: "lost",
    is_returned: false,
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const token = localStorage.getItem("token");


  useEffect(() => {
    if (!token) {
      alert("Silakan login ulang");
      navigate("/login");
      return;
    }

    fetch(`http://127.0.0.1:8000/api/posts/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("Gagal fetch");
        return res.json();
      })
      .then((data) => {
        setForm({
          title: data.title || "",
          description: data.description || "",
          location: data.location || "",
          status: data.status || "lost",
          is_returned: data.is_returned || false,
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        alert("Gagal mengambil data post");
        navigate(-1);
      });
  }, [id, navigate, token]);


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch(
        `http://127.0.0.1:8000/api/posts/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Gagal update");
      }

      alert("Post berhasil diupdate");
      navigate("/dashboard/posts");
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl border shadow">
      <h1 className="text-2xl font-bold mb-8">Edit Post</h1>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* TITLE */}
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Nama Barang"
          className="w-full border rounded-xl px-4 py-3"
          required
        />

        {/* STATUS */}
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full border rounded-xl px-4 py-3"
        >
          <option value="lost">Hilang</option>
          <option value="found">Ditemukan</option>
        </select>

        {/* LOCATION */}
        <input
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Lokasi"
          className="w-full border rounded-xl px-4 py-3"
          required
        />

        {/* DESCRIPTION */}
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows="5"
          placeholder="Deskripsi"
          className="w-full border rounded-xl px-4 py-3"
          required
        />

        {/* IS RETURNED */}
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="is_returned"
            checked={form.is_returned}
            onChange={handleChange}
          />
          Barang sudah dikembalikan
        </label>

        {/* BUTTONS */}
        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-3 border rounded-xl"
          >
            Batal
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="px-7 py-3 bg-primary text-white rounded-xl font-semibold"
          >
            {submitting ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </form>
    </div>
  );
}
