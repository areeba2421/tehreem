export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-pink-600">TechBlog</h1>
          <nav className="space-x-4 text-sm">
            <a href="#" className="hover:text-pink-500">Home</a>
            <a href="#" className="hover:text-pink-500">Articles</a>
            <a href="#" className="hover:text-pink-500">About</a>
          </nav>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative">
        <img
          src="a.jpg"
          alt="banner"
          className="w-80 h-64 object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h2 className="text-4xl font-extrabold text-white">
            Latest Tech Insights & Trends
          </h2>
        </div>
      </section>

      {/* Blog Cards */}
      <main className="max-w-5xl mx-auto p-6 grid md:grid-cols-2 gap-6">
        {/* Card 1 */}
        <article className="bg-white rounded-xl shadow hover:shadow-lg transition">
          <img
            src="web.jpg"
            alt="post1"
            className="w-full h-40 object-cover rounded-t-xl"
          />
          <div className="p-4">
            <h3 className="text-lg font-bold">Why WebAssembly Matters</h3>
            <p className="text-sm text-gray-600 mt-2">
              WebAssembly is revolutionizing performance on the web with near-native speed…
            </p>
            <div className="mt-3 flex gap-2">
              <span className="px-2 py-1 bg-pink-100 text-pink-600 rounded text-xs">#wasm</span>
              <span className="px-2 py-1 bg-pink-100 text-pink-600 rounded text-xs">#web</span>
            </div>
          </div>
        </article>

        {/* Card 2 */}
        <article className="bg-white rounded-xl shadow hover:shadow-lg transition">
          <img
            src="ai.jpg"
            alt="post2"
            className="w-100 h-40 object-cover rounded-t-xl"
          />
          <div className="p-4">
            <h3 className="text-lg font-bold">AI on the Edge</h3>
            <p className="text-sm text-gray-600 mt-2">
              Edge AI makes apps faster, private, and offline-ready. Learn how it works…
            </p>
            <div className="mt-3 flex gap-2">
              <span className="px-2 py-1 bg-pink-100 text-pink-600 rounded text-xs">#AI</span>
              <span className="px-2 py-1 bg-pink-100 text-pink-600 rounded text-xs">#edge</span>
            </div>
          </div>
        </article>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-5xl mx-auto p-4 text-center text-sm text-gray-500">
          © 2025 TechBlog. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
