import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Feed() {
  const [currentUserId, setCurrentUserId] = useState(null);
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [commentInputs, setCommentInputs] = useState({});
  const [openComments, setOpenComments] = useState({});
  const navigate = useNavigate();

 
  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/posts");

      const formatted = res.data.map((p) => ({
        ...p,
        likes: p.likes_count ?? 0,
        commentsCount: p.comments_count ?? 0,
        commentsList: p.comments ?? [],
        user: p.user ?? { username: "Unknown" },
        image: p.image ?? null,
      }));

      setPosts(formatted);
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

 useEffect(() => {
    fetchPosts();
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/profile", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        setCurrentUserId(res.data.id);
      } catch (err) {
        console.error("User fetch error:", err);
      }
    };

    fetchUser();
  }, []);

  const handleLike = async (postId) => {
    try {
      await axios.post(
        `http://127.0.0.1:8000/api/posts/${postId}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            Accept: "application/json",
          },
        }
      );
      fetchPosts();
    } catch (err) {
      console.error("Like error:", err);
    }
  };

 
  const handleComment = async (postId) => {
    const content = commentInputs[postId];
    if (!content?.trim()) return;

    try {
      await axios.post(
        `http://127.0.0.1:8000/api/posts/${postId}/comments`,
        { content },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            Accept: "application/json",
          },
        }
      );

      setCommentInputs({ ...commentInputs, [postId]: "" });
      setOpenComments({ ...openComments, [postId]: true });
      fetchPosts();
    } catch (err) {
      console.error("Comment error:", err);
    }
  };

  const handleDeleteComment = async (commentId) => {
  if (!window.confirm("Hapus komentar ini?")) return;

  try {
    await axios.delete(
      `http://127.0.0.1:8000/api/comments/${commentId}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    fetchPosts();
  } catch (err) {
    console.error("Delete error:", err);
  }
};


  const toggleComments = (postId) => {
    setOpenComments({
      ...openComments,
      [postId]: !openComments[postId],
    });
  };

 
  const filteredPosts = useMemo(() => {
    if (!search.trim()) return posts;
    const q = search.toLowerCase();

    return posts.filter(
      (p) =>
        p.title?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.user?.username?.toLowerCase().includes(q) ||
        p.location?.toLowerCase().includes(q) ||
        p.status?.toLowerCase().includes(q)
    );
  }, [posts, search]);

  return (
    <div className="max-w-3xl mx-auto space-y-8 px-4 md:px-0 py-6">
      {/* HEADER */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() =>
                window.history.length > 1
                  ? navigate(-1)
                  : navigate("/")
              }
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

        {/* SEARCH */}
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari barang, lokasi, atau username..."
            className="w-full rounded-2xl border px-4 py-2.5 pl-10 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </span>
        </div>
      </div>

      {/* POSTS */}
      {filteredPosts.map((post) => (
        <div
          key={post.id}
          className="bg-white rounded-3xl border shadow-lg overflow-hidden"
        >
          {/* USER */}
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                {post.user.username.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold">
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
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-medium text-gray-700">
                📍 {post.location || "-"}
              </div>
            </div>
          )}

          {/* CONTENT */}
          <div className="px-6 py-5 space-y-4">
            <h2 className="font-bold text-lg text-gray-800">
              {post.title}
            </h2>

            <p className="text-gray-600">{post.description}</p>

            {/* ACTION */}
            <div className="flex items-center gap-5 text-sm">
              <button
                onClick={() => handleLike(post.id)}
                className="flex items-center gap-1 text-gray-600 hover:text-red-500 transition"
              >
                ❤️ {post.likes}
              </button>

              <button
                onClick={() => toggleComments(post.id)}
                className="flex items-center gap-1 text-gray-600 hover:text-blue-500 transition"
              >
                💬 {post.commentsCount}
              </button>
            </div>

            {/* COMMENT SECTION */}
            {openComments[post.id] && (
              <div className="mt-4 border-t pt-4 space-y-4">
                {/* COMMENT LIST */}
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {post.commentsList.length === 0 ? (
                    <p className="text-sm text-gray-400">
                      Belum ada komentar
                    </p>
                  ) : (
                    post.commentsList.map((c) => (
                    <div
                      key={c.id}
                      className="bg-gray-100 rounded-xl px-4 py-2 flex justify-between items-start"
                    >
                      <div>
                        <p className="text-sm font-semibold">
                          @{c.user?.username}
                        </p>
                        <p className="text-sm text-gray-700">
                          {c.content}
                        </p>
                      </div>

                      {currentUserId && c.user_id === currentUserId && (
                        <button
                          onClick={() => handleDeleteComment(c.id)}
                          className="text-red-400 hover:text-red-600 text-sm"
                        >
                          🗑
                        </button>
                      )}
                    </div>
                  ))
                  )}
                </div>

                {/* INPUT */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={commentInputs[post.id] || ""}
                    onChange={(e) =>
                      setCommentInputs({
                        ...commentInputs,
                        [post.id]: e.target.value,
                      })
                    }
                    placeholder="Tulis komentar..."
                    className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    onClick={() => handleComment(post.id)}
                    className="px-4 py-2 bg-primary text-white rounded-full text-sm font-medium hover:opacity-90 transition"
                  >
                    Kirim
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
