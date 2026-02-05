export default function DashboardHome() {
  return (
    <div className="space-y-10">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome back 👋
        </h1>
        <p className="text-gray-500 mt-1">
          Here’s what’s happening around you
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6">
        
        <div className="bg-white p-6 rounded-2xl border flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-xl">
            📝
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Posts</p>
            <h2 className="text-2xl font-bold">4</h2>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center text-red-500 text-xl">
            ❤️
          </div>
          <div>
            <p className="text-sm text-gray-500">Likes</p>
            <h2 className="text-2xl font-bold">36</h2>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-500 text-xl">
            💬
          </div>
          <div>
            <p className="text-sm text-gray-500">Comments</p>
            <h2 className="text-2xl font-bold">8</h2>
          </div>
        </div>

      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-3xl border p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-gray-800">
            Recent Activity
          </h2>
          <span className="text-sm text-primary cursor-pointer hover:underline">
            View all
          </span>
        </div>

        <div className="space-y-4">
          
          <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              📍
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-800">
                Lost Wallet
              </p>
              <p className="text-sm text-gray-500">
                Karawang • 2 hours ago
              </p>
            </div>
            <span className="text-xs px-3 py-1 rounded-full bg-red-50 text-red-600 font-medium">
              Lost
            </span>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
              📦
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-800">
                Found Earphones
              </p>
              <p className="text-sm text-gray-500">
                Cikampek • Yesterday
              </p>
            </div>
            <span className="text-xs px-3 py-1 rounded-full bg-green-50 text-green-600 font-medium">
              Found
            </span>
          </div>

        </div>
      </div>

    </div>
  );
}
