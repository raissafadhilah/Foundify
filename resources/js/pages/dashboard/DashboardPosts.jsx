import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function DashboardPosts() {
  const [posts, setPosts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  // -----------------------------
  // Ambil data posts
  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/posts", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          Accept: "application/json",
        },
      });
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // -----------------------------
  // Modal hapus
  const openDeleteModal = (post) => {
    setSelectedPost(post);
    setShowModal(true);
  };
  const closeModal = () => {
    setShowModal(false);
    setSelectedPost(null);
  };

  // -----------------------------
  // Hapus post
  const handleDelete = async () => {
    if (!selectedPost) return;

    try {
      const res = await fetch(`/api/posts/${selectedPost.id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          Accept: "application/json",
        },
      });

      if (res.ok) {
        // update local state
        setPosts(posts.filter((p) => p.id !== selectedPost.id));
        closeModal();

        // kasih signal ke tab lain
        localStorage.setItem("postsSync", JSON.stringify({
          action: "delete",
          postId: selectedPost.id,
          timestamp: Date.now(),
        }));
      } else {
        alert("Gagal menghapus post");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan saat menghapus post");
    }
  };

  // -----------------------------
  // Listener sinkronisasi antar tab
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === "postsSync" && e.newValue) {
        const sync = JSON.parse(e.newValue);

        if (sync.action === "delete") {
          setPosts((prev) => prev.filter((p) => p.id !== sync.postId));
        }
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return (
    <>
      <div className="space-y-6 max-w-5xl mx-auto px-4 md:px-0 py-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white border rounded-2xl p-6 flex flex-col md:flex-row gap-6 shadow-sm hover:shadow-lg transition-transform transform hover:-translate-y-1 animate-fade-up"
          >
            {/* IMAGE */}
            {post.image && (
              <img
                src={post.image}
                alt={post.title}
                className="w-full md:w-40 h-40 md:h-40 object-cover rounded-xl border flex-shrink-0 transition-transform hover:scale-105"
              />
            )}

            {/* CONTENT */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h2 className="font-semibold text-lg md:text-xl text-gray-800">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-600 mt-2">{post.description}</p>
              </div>

              {/* ACTION (HANYA PUNYA SENDIRI) */}
              {user?.id === post.user_id && (
                <div className="flex gap-3 mt-4 md:mt-0 justify-start md:justify-end">
                  <Link
                    to={`/dashboard/posts/${post.id}/edit`}
                    className="px-4 py-2 text-sm border rounded-xl hover:bg-gray-100 transition"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => openDeleteModal(post)}
                    className="px-4 py-2 text-sm bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* MODAL DELETE */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-lg animate-modal-scale">
            <h2 className="text-xl font-bold mb-4">Hapus Post?</h2>
            <p className="text-sm text-gray-600 mb-6">
              Post <b>{selectedPost?.title}</b> akan dihapus permanen.
            </p>

            <div className="flex justify-end gap-4">
              <button
                onClick={closeModal}
                className="px-6 py-2 border rounded-xl hover:bg-gray-50 transition"
              >
                Batal
              </button>

              <button
                onClick={handleDelete}
                className="px-6 py-2 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tailwind Animations */}
      <style>
        {`
          @keyframes fadeUp {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes fadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          @keyframes modalScale {
            0% { opacity: 0; transform: scale(0.9); }
            100% { opacity: 1; transform: scale(1); }
          }
          .animate-fade-up { animation: fadeUp 0.8s ease-out forwards; }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
          .animate-modal-scale { animation: modalScale 0.3s ease-out forwards; }
        `}
      </style>
    </>
  );
}
