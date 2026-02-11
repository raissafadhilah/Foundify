import { useEffect, useState } from "react";

export default function DashboardHome() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/api/dashboard", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        Accept: "application/json",
      },
    })
      .then((res) => res.json())
      .then(setData);
  }, []);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold">Welcome back 👋</h1>
        <p className="text-gray-500">Here’s what’s happening around you</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <Stat title="Total Posts" icon="📝" value={data?.total_posts} />
        <Stat title="Likes" icon="❤️" value={data?.likes} />
        <Stat title="Comments" icon="💬" value={data?.comments} />
      </div>

      <div className="bg-white rounded-3xl border p-6">
        <h2 className="font-bold mb-4">Recent Activity</h2>

        {data?.recent_posts?.map((post) => (
          <div key={post.id} className="flex gap-4 p-4 hover:bg-gray-50 rounded-xl">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              📍
            </div>
            <div className="flex-1">
              <p className="font-medium">{post.title}</p>
              <p className="text-sm text-gray-500">{post.location}</p>
            </div>
            <span className="text-xs px-3 py-1 rounded-full bg-gray-100">
              {post.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ title, icon, value }) {
  return (
    <div className="bg-white p-6 rounded-2xl border flex gap-4">
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-xl">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h2 className="text-2xl font-bold">{value || 0}</h2>
      </div>
    </div>
  );
}
