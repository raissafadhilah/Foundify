import { useEffect, useState } from "react";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:8000/api/posts", {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Hapus post ini?")) return;

    await fetch(`/api/posts/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setPosts(posts.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto px-4 md:px-0 py-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
        Your Posts
      </h1>

      {posts.map((post) => (
        <div
          key={post.id}
          className="bg-white rounded-2xl border shadow-lg overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl animate-fade-up"
        >
          {/* Header */}
          <div className="px-6 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg md:text-xl font-bold text-gray-800">
                {post.title}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                @{post.user?.username || "unknown"} •{" "}
                {new Date(post.created_at).toLocaleDateString("id-ID", {
                  dateStyle: "medium",
                })}
              </p>
            </div>

            {/* Delete Button */}
            {post.user && (
              <button
                onClick={() => handleDelete(post.id)}
                className="text-red-500 hover:bg-red-50 px-3 py-1 rounded-full transition"
              >
                Delete
              </button>
            )}
          </div>

          {/* Content */}
          <div className="px-6 pb-6">
            <p className="text-gray-600">{post.content}</p>

            {post.image && (
              <img
                src={post.image}
                alt={post.title}
                className="mt-4 w-full max-h-[400px] object-cover rounded-xl shadow-sm transition-transform hover:scale-105"
              />
            )}
          </div>
        </div>
      ))}

      {/* Tailwind Animations */}
      <style>
        {`
          @keyframes fadeUp {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-up { animation: fadeUp 0.8s ease-out forwards; }
        `}
      </style>
    </div>
  );
}
