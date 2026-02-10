import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    content: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/posts/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setForm({
          title: data.title,
          content: data.content,
        });
        setLoading(false);
      })
      .catch(() => {
        alert("Gagal mengambil data post");
        navigate(-1);
      });
  }, [id, navigate]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`/api/posts/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      navigate("/dashboard/posts");
    } else {
      alert("Gagal update post");
    }
  };

  if (loading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl border">
      <h1 className="text-2xl font-bold mb-8">Edit Post</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Judul"
          className="w-full border rounded-xl px-4 py-3"
          required
        />

        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          rows="5"
          placeholder="Isi post"
          className="w-full border rounded-xl px-4 py-3"
          required
        />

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
            className="px-7 py-3 bg-primary text-white rounded-xl font-semibold"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
}
