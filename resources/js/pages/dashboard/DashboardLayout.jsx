import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false); // hamburger
  const user = JSON.parse(localStorage.getItem("user"));

  const linkClass = (path) =>
    `block px-4 py-2 rounded-xl transition font-medium text-sm md:text-base ${
      location.pathname === path
        ? "bg-primary/20 text-primary"
        : "text-gray-600 hover:text-primary hover:bg-gray-100"
    }`;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("lastDashboardUrl");
    navigate("/login", { replace: true });
  };

  // -----------------------------
  // Hard lock: cek token & user setiap mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    const localUser = JSON.parse(localStorage.getItem("user"));
    if (!token || !localUser || localUser.id !== user?.id) {
      navigate("/login", { replace: true });
    }
  }, [navigate, user?.id]);

  // -----------------------------
  // Simpan last active URL di localStorage setiap pindah halaman
  useEffect(() => {
    localStorage.setItem("lastDashboardUrl", location.pathname);
  }, [location.pathname]);

  // -----------------------------
  // Sync URL & logout antar tab
  useEffect(() => {
    const syncTab = (e) => {
      // redirect ke last URL di tab lain
      if (e.key === "lastDashboardUrl") {
        const lastUrl = e.newValue;
        if (lastUrl && lastUrl !== location.pathname) {
          navigate(lastUrl, { replace: true });
        }
      }

      // kalau token dihapus (logout) di tab lain
      if (e.key === "token" && !e.newValue) {
        navigate("/login", { replace: true });
      }

      // kalau user diubah di tab lain (ganti akun)
      if (e.key === "user") {
        const newUser = JSON.parse(e.newValue);
        if (!newUser || newUser.id !== user?.id) {
          navigate("/login", { replace: true });
        }
      }
    };

    window.addEventListener("storage", syncTab);
    return () => window.removeEventListener("storage", syncTab);
  }, [location.pathname, navigate, user?.id]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background font-sans">

      {/* Navbar Mobile */}
      <div className="md:hidden flex items-center justify-between bg-white px-6 py-4 border-b">
        <h1 className="text-2xl font-bold text-primary">Foundify</h1>
        <button
          onClick={() => setOpen(!open)}
          className="text-gray-600 focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`bg-white md:bg-white border-b md:border-r md:h-screen px-6 py-6 md:py-10 flex-shrink-0 transition-all duration-300
          ${open ? "block absolute top-16 left-0 w-64 z-50 shadow-lg" : "hidden md:block"}
        `}
      >
        <h1 className="text-2xl font-bold tracking-tight text-primary mb-8 text-center md:text-left">
          Foundify
        </h1>

        <nav className="space-y-2 text-sm md:text-base">
          <Link to="/dashboard" className={linkClass("/dashboard")}>Dashboard</Link>
          <Link to="/dashboard/posts" className={linkClass("/dashboard/posts")}>View Posts</Link>
          <Link to="/dashboard/create" className={linkClass("/dashboard/create")}>Create Post</Link>
          <Link to="/dashboard/profile" className={linkClass("/dashboard/profile")}>Profile</Link>

          <div className="my-4 border-t" />

          <button
            onClick={handleLogout}
            className="block w-full text-left px-4 py-2 rounded-xl text-red-500 font-semibold hover:bg-red-50 transition"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-6 md:p-10 relative z-0">
        <Outlet />
      </main>

      {/* Overlay sidebar mobile */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
        />
      )}
    </div>
  );
}
