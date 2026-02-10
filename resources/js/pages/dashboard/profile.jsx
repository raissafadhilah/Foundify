import { useState, useEffect } from "react";

export default function Profile() {
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [loading, setLoading] = useState(false);

  const colors = ["bg-red-500", "bg-blue-500", "bg-green-500", "bg-purple-500"];
  const color = username
    ? colors[username.charCodeAt(0) % colors.length]
    : "bg-gray-300";

  useEffect(() => {
    fetch("/api/profile", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setUsername(data.username || "");
        setBio(data.bio || "");
        if (data.avatar) {
          setAvatarPreview(`/storage/${data.avatar}`);
        }
      });
  }, []);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleEditProfile = async () => {
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("username", username);
      formData.append("bio", bio);
      if (avatar) formData.append("avatar", avatar);

      const res = await fetch("/api/profile", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        alert("Profile berhasil diupdate ✅");
      } else {
        alert(data.message || "Gagal update profile ❌");
      }
    } catch (err) {
      console.log(err);
      alert("Gagal update profile ❌");
    } finally {
      setLoading(false);
    }
  };

  const avatarContent = avatarPreview ? (
    <img
      src={avatarPreview}
      className="w-full h-full object-cover rounded-full transition-transform duration-300 hover:scale-105"
    />
  ) : (
    username?.charAt(0)?.toUpperCase() || "?"
  );

  return (
    <div className="max-w-3xl mx-auto space-y-8 px-4 sm:px-6 lg:px-0 animate-fade-in-up">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Profile</h1>
        <p className="text-gray-500 mt-1">Manage your personal information</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-3xl border shadow-lg p-8 flex flex-col sm:flex-row items-center gap-6">
        <div
          className={`w-28 h-28 rounded-full overflow-hidden flex items-center justify-center text-white text-4xl font-bold ${color} flex-shrink-0`}
        >
          {avatarContent}
        </div>

        <div className="flex-1 w-full space-y-4">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            className="border rounded-xl p-3 w-full focus:ring-2 focus:ring-primary transition"
          />

          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Bio"
            className="border rounded-xl p-3 w-full focus:ring-2 focus:ring-primary transition"
            rows={3}
          />

          <div>
            <label className="text-sm font-medium text-gray-600">Change Avatar</label>
            <input
              type="file"
              onChange={handleAvatarChange}
              className="mt-1 w-full"
            />
          </div>

          <button
            onClick={handleEditProfile}
            disabled={loading}
            className="mt-4 w-full sm:w-auto bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >
            {loading ? "Updating..." : "Save Changes"}
          </button>
        </div>
      </div>

      {/* Animations */}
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
