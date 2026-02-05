export default function Profile() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Profile
        </h1>
        <p className="text-gray-500 mt-1">
          Manage your personal information
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-3xl border p-8 flex items-center gap-6">
        
        {/* Avatar */}
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-3xl font-bold">
          R
        </div>

        {/* Info */}
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-800">
            Raissa
          </h2>
          <p className="text-gray-500">
            raissa@gmail.com
          </p>

          <button className="mt-4 px-5 py-2 rounded-xl border text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
            Edit Profile
          </button>
        </div>

      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl border text-center">
          <p className="text-sm text-gray-500">Total Posts</p>
          <h3 className="text-2xl font-bold mt-2">4</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl border text-center">
          <p className="text-sm text-gray-500">Lost Items</p>
          <h3 className="text-2xl font-bold mt-2 text-red-500">2</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl border text-center">
          <p className="text-sm text-gray-500">Found Items</p>
          <h3 className="text-2xl font-bold mt-2 text-green-600">2</h3>
        </div>

      </div>

    </div>
  );
}
