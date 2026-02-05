import { useState } from "react";

const dummyPosts = [
  {
    id: 1,
    user: "raiss.noct",
    avatar: "https://i.pravatar.cc/100?img=12",
    image: "https://images.unsplash.com/photo-1517256673644-36ad11246d21?auto=format&fit=crop&w=900&q=80",
    title: "Dompet Hitam Hilang",
    caption: "Hilang di sekitar alun-alun, isi KTP & ATM.",
    location: "Karawang",
    type: "Lost",
    likes: 14,
    time: "1 jam lalu",
  },
  {
    id: 2,
    user: "foundify.dev",
    avatar: "https://i.pravatar.cc/100?img=32",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80",
    title: "Kunci Motor Ditemukan",
    caption: "Ditemukan dekat halte bus, silakan hubungi.",
    location: "Cikampek",
    type: "Found",
    likes: 22,
    time: "4 jam lalu",
  },
];

export default function Feed() {
  const [posts, setPosts] = useState(dummyPosts);

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">
          Lost & Found Feed
        </h1>

        <span className="text-sm text-gray-500">
          {posts.length} posts
        </span>
      </div>

      {/* Posts */}
      {posts.map((post) => (
        <div
          key={post.id}
          className="bg-white rounded-3xl border shadow-sm overflow-hidden"
        >
          {/* Top */}
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <img
                src={post.avatar}
                className="w-11 h-11 rounded-full"
                alt=""
              />
              <div>
                <p className="font-semibold text-sm">
                  {post.user}
                </p>
                <p className="text-xs text-gray-400">
                  {post.time}
                </p>
              </div>
            </div>

            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full
              ${
                post.type === "Lost"
                  ? "bg-red-100 text-red-600"
                  : "bg-green-100 text-green-600"
              }`}
            >
              {post.type}
            </span>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src={post.image}
              className="w-full h-[420px] object-cover"
              alt=""
            />

            {/* Location overlay */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-medium text-gray-700">
              📍 {post.location}
            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-5 space-y-4">
            <div>
              <h2 className="font-bold text-lg text-gray-800">
                {post.title}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {post.caption}
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <button className="flex items-center gap-1 text-sm font-medium hover:text-red-500 transition">
                  ❤️ {post.likes}
                </button>

                <button className="flex items-center gap-1 text-sm font-medium hover:text-primary transition">
                  💬 Comment
                </button>
              </div>

              <button className="text-sm text-primary font-semibold hover:underline">
                View Detail
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
