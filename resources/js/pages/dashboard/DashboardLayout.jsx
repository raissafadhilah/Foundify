import { Link, Outlet, useLocation } from "react-router-dom";

export default function DashboardLayout() {
  const location = useLocation();

  const linkClass = (path) =>
    `block px-4 py-2 rounded-xl transition font-medium ${
      location.pathname === path
        ? "bg-primary/10 text-primary"
        : "text-gray-600 hover:text-primary hover:bg-gray-100"
    }`;

  return (
    <div className="min-h-screen flex bg-background font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r px-6 py-8">

        <h1 className="text-2xl font-bold tracking-tight text-primary mb-10">
          Foundify
        </h1>

        {/* Navigation */}
        <nav className="space-y-2 text-sm">
          <Link to="/dashboard" className={linkClass("/dashboard")}>
            Dashboard
          </Link>

          <Link to="/dashboard/posts" className={linkClass("/dashboard/posts")}>
            View Posts
          </Link>

          <Link to="/dashboard/create" className={linkClass("/dashboard/create")}>
            Create Post
          </Link>

          <Link to="/dashboard/profile" className={linkClass("/dashboard/profile")}>
            Profile
          </Link>

          {/* Divider */}
          <div className="my-4 border-t" />

          <button className="block w-full text-left px-4 py-2 rounded-xl text-red-500 font-semibold hover:bg-red-50 transition">
            Logout
          </button>
        </nav>

      </aside>

      {/* Content */}
      <main className="flex-1 p-10">
        <Outlet />
      </main>
    </div>
  );
}
