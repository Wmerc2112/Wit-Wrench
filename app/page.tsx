import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-gray-900 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">🔧 Wit-Wrench</h1>
          <div className="space-x-6">
            <Link href="/" className="hover:text-blue-400">Home</Link>
            <Link href="/mechanics" className="hover:text-blue-400">Find Mechanics</Link>
            <Link href="/ai-assistant" className="hover:text-blue-400">AI Assistant</Link>
            <Link href="/tips" className="hover:text-blue-400">Pro Tips</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto text-center px-4">
          <h2 className="text-5xl font-bold mb-6">Car Trouble? We've Got You Covered</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Connect with certified mechanics for expert help, or use our AI assistant for quick diagnostics and pro tips
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/mechanics"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Find a Mechanic
            </Link>
            <Link
              href="/ai-assistant"
              className="bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-950 transition border border-white"
            >
              Try AI Assistant
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">👨‍🔧</div>
              <h4 className="text-xl font-bold mb-3">Certified Mechanics</h4>
              <p className="text-gray-600">
                Browse our directory of verified, certified technicians ready to help with any car issue
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">🤖</div>
              <h4 className="text-xl font-bold mb-3">AI Diagnostics</h4>
              <p className="text-gray-600">
                Get instant help for simple issues with our AI assistant - available 24/7
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">💡</div>
              <h4 className="text-xl font-bold mb-3">Pro Tips</h4>
              <p className="text-gray-600">
                Learn maintenance tips and tricks to keep your vehicle running smoothly
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto text-center px-4">
          <h3 className="text-3xl font-bold mb-4">Need Help Right Now?</h3>
          <p className="text-xl mb-8">Start with our AI assistant or find a mechanic near you</p>
          <Link
            href="/ai-assistant"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto text-center">
          <p>&copy; 2025 Wit-Wrench. Connecting drivers with automotive expertise.</p>
        </div>
      </footer>
    </div>
  );
}
