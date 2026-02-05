export default function CreatePost() {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl border shadow-sm p-8">
      
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-gray-800">
          Create Post
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Report lost or found items around you
        </p>
      </div>

      <form className="space-y-7">
        
        {/* Upload Image */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Item Photo
          </label>

          <div className="flex flex-col items-center justify-center h-52 rounded-2xl border-2 border-dashed bg-gray-50 hover:border-primary transition cursor-pointer">
            <div className="text-3xl mb-2">📸</div>
            <p className="text-sm text-gray-600 font-medium">
              Upload item photo
            </p>
            <p className="text-xs text-gray-400 mt-1">
              JPG / PNG • Max 5MB
            </p>
          </div>
        </div>

        {/* Post Type */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Post Type
          </label>

          <div className="grid grid-cols-2 gap-4">
            
            <label className="flex items-center gap-3 p-4 border rounded-2xl cursor-pointer hover:border-red-400 transition">
              <input type="radio" name="type" className="accent-red-500" />
              <div>
                <p className="font-semibold text-red-600">Lost</p>
                <p className="text-xs text-gray-500">
                  I lost an item
                </p>
              </div>
            </label>

            <label className="flex items-center gap-3 p-4 border rounded-2xl cursor-pointer hover:border-green-400 transition">
              <input type="radio" name="type" className="accent-green-500" />
              <div>
                <p className="font-semibold text-green-600">Found</p>
                <p className="text-xs text-gray-500">
                  I found an item
                </p>
              </div>
            </label>

          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Location
          </label>
          <input
            type="text"
            placeholder="e.g. Karawang, Cikampek"
            className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary focus:outline-none"
          />
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Title
          </label>
          <input
            type="text"
            placeholder="Black wallet near mall"
            className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary focus:outline-none"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Description
          </label>
          <textarea
            rows="4"
            placeholder="Describe the item, time, and details"
            className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary focus:outline-none resize-none"
          />
        </div>

        {/* Action */}
        <div className="flex justify-end gap-4 pt-6">
          <button
            type="button"
            className="px-6 py-3 rounded-xl border text-gray-600 font-medium hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-7 py-3 rounded-xl bg-primary text-white font-semibold hover:opacity-90 transition"
          >
            Publish
          </button>
        </div>

      </form>
    </div>
  );
}
