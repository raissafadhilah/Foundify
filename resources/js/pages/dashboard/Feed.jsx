import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // ----------------------------
  // Fetch posts
  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/posts");
      const postsWithExtras = res.data.map((p) => ({
        ...p,
        likes: p.likes ?? 0,
        comments: p.comments ?? 0,
        liked: false,
        user: p.user ?? { username: "Unknown", avatar: null },
        image: p.image ?? null,
      }));
      setPosts(postsWithExtras);
      localStorage.setItem("feedPosts", JSON.stringify(postsWithExtras));
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  useEffect(() => {
    fetchPosts();
    const interval = setInterval(fetchPosts, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const syncTab = (e) => {
      if (e.key === "feedPosts" && e.newValue) {
        setPosts(JSON.parse(e.newValue));
      }
    };
    window.addEventListener("storage", syncTab);
    return () => window.removeEventListener("storage", syncTab);
  }, []);

  // ----------------------------
  // Like (frontend only)
  const handleLike = (postId) => {
    setPosts((prev) => {
      const updated = prev.map((p) => {
        if (p.id === postId) {
          const liked = !p.liked;
          const likes = liked ? p.likes + 1 : p.likes - 1;
          return { ...p, liked, likes };
        }
        return p;
      });
      localStorage.setItem("feedPosts", JSON.stringify(updated));
      return updated;
    });
  };

  // ----------------------------
  // Filtered posts (SEARCH)
  const filteredPosts = useMemo(() => {
    if (!search.trim()) return posts;

    const q = search.toLowerCase();

    return posts.filter((p) => {
      return (
        p.title?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.user?.username?.toLowerCase().includes(q) ||
        p.location?.toLowerCase().includes(q) ||
        p.status?.toLowerCase().includes(q)
      );
    });
  }, [posts, search]);

  return (
    <div className="max-w-3xl mx-auto space-y-8 px-4 md:px-0 py-6">
      {/* HEADER */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (window.history.length > 1) {
                  navigate(-1);
                } else {
                  navigate("/");
                }
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full border text-gray-600 hover:bg-gray-100 transition"
            >
              ← Back
            </button>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              Lost & Found Feed
            </h1>
          </div>

          <span className="text-sm md:text-base text-gray-500">
            {filteredPosts.length} posts
          </span>
        </div>

        {/* SEARCH BAR */}
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari barang, lokasi, atau username..."
            className="w-full rounded-2xl border px-4 py-2.5 pl-10 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </span>

          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* POSTS */}
      {filteredPosts.length === 0 ? (
        <div className="text-center text-gray-500 py-16">
          <p className="text-lg font-medium">😕 Tidak ada hasil</p>
          <p className="text-sm">Coba kata kunci lain</p>
        </div>
      ) : (
        filteredPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-3xl border shadow-lg overflow-hidden animate-fade-up"
          >
            {/* USER */}
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                  {post.user.username.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-sm md:text-base">
                    @{post.user.username}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(post.created_at).toLocaleString("id-ID", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                </div>
              </div>

              <span
                className={`text-xs font-semibold px-3 py-1 rounded-full ${
                  post.status === "lost"
                    ? "bg-red-100 text-red-600"
                    : "bg-blue-100 text-blue-600"
                }`}
              >
                {post.status === "lost" ? "Lost" : "Found"}
              </span>
            </div>

            {/* IMAGE */}
            {post.image && (
              <div className="relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-[420px] object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs md:text-sm font-medium text-gray-700">
                  📍 {post.location || "-"}
                </div>
              </div>
            )}

            {/* CONTENT */}
            <div className="px-6 py-5 space-y-4">
              <div>
                <h2 className="font-bold text-lg md:text-xl text-gray-800">
                  {post.title}
                </h2>
                <p className="text-sm md:text-base text-gray-600 mt-1">
                  {post.description}
                </p>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 text-sm md:text-base">
                <span
                  className={`font-medium ${
                    post.status === "found" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {post.status === "found"
                    ? "✅ Barang sudah ketemu"
                    : "❌ Barang belum ketemu"}
                </span>

                <div className="flex items-center gap-4 mt-2 md:mt-0">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-1 px-3 py-1 rounded-full border transition ${
                      post.liked
                        ? "bg-primary/20 text-primary border-primary"
                        : "text-gray-600 border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    ❤️ {post.likes}
                  </button>
                  <span className="flex items-center gap-1 text-gray-600">
                    💬 {post.comments}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))
      )}

      {/* ANIMATION */}
      <style>
        {`
          @keyframes fadeUp {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-up {
            animation: fadeUp 0.8s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
}
