"use client";

import Link from "next/link";
import { useState } from "react";

// Sample community posts
const initialPosts = [
  {
    id: 1,
    vehicle: "2015 Honda Civic",
    issue: "Check engine light - P0420 code",
    user: "MikeT",
    date: "2 days ago",
    solution: "Replaced the catalytic converter after trying everything else. Turns out it was actually failing. Cost me $800 but fixed the issue permanently. Pro tip: Get a second opinion before replacing - some mechanics tried to sell me an O2 sensor first which didn't help.",
    likes: 24,
    comments: 8,
  },
  {
    id: 2,
    vehicle: "2018 Toyota Camry",
    issue: "Squeaking noise when braking",
    user: "Sarah_Drives",
    date: "1 week ago",
    solution: "It was just the brake pad wear indicators doing their job. Replaced front brake pads and rotors at 45k miles. Went with ceramic pads this time - much quieter! Total cost: $320 at local shop.",
    likes: 18,
    comments: 5,
  },
  {
    id: 3,
    vehicle: "2012 Ford F-150",
    issue: "Transmission slipping between 2nd and 3rd gear",
    user: "TruckGuy88",
    date: "3 weeks ago",
    solution: "Changed transmission fluid and filter first ($150). Problem persisted. Ended up being a solenoid pack failure. Had it replaced by certified mechanic for $650. Truck runs perfect now. Don't ignore transmission issues - they get worse fast!",
    likes: 31,
    comments: 12,
  },
  {
    id: 4,
    vehicle: "2020 Tesla Model 3",
    issue: "12V battery dead after sitting for 2 weeks",
    user: "ElectricEve",
    date: "4 days ago",
    solution: "This is actually common with Teslas. The 12V battery (not the main battery) can drain if car sits. Replaced it under warranty. Tesla mobile service came to my house - super convenient. If out of warranty, it's about $200.",
    likes: 15,
    comments: 6,
  },
  {
    id: 5,
    vehicle: "2016 Jeep Wrangler",
    issue: "Death wobble at highway speeds",
    user: "JeepLife",
    date: "1 month ago",
    solution: "Classic Jeep problem. Started with ball joints, then track bar, then steering stabilizer. Finally found loose tie rod ends. Replaced all front end components for $800. Rock solid now. Get a full front end inspection if you have this issue.",
    likes: 42,
    comments: 19,
  },
];

export default function CommunityPage() {
  const [posts, setPosts] = useState(initialPosts);
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPost, setNewPost] = useState({
    vehicle: "",
    issue: "",
    solution: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const post = {
      id: posts.length + 1,
      vehicle: newPost.vehicle,
      issue: newPost.issue,
      user: "You",
      date: "Just now",
      solution: newPost.solution,
      likes: 0,
      comments: 0,
    };
    setPosts([post, ...posts]);
    setNewPost({ vehicle: "", issue: "", solution: "" });
    setShowNewPost(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-gray-900 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">🔧 Wit-Wrench</Link>
          <div className="space-x-6">
            <Link href="/" className="hover:text-blue-400">Home</Link>
            <Link href="/mechanics" className="hover:text-blue-400">Find Mechanics</Link>
            <Link href="/ai-assistant" className="hover:text-blue-400">AI Assistant</Link>
            <Link href="/tips" className="hover:text-blue-400">Pro Tips</Link>
            <Link href="/community" className="text-blue-400">Community</Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Community Solutions</h1>
            <p className="text-gray-600">
              Real drivers sharing real solutions to car problems
            </p>
          </div>
          <button
            onClick={() => setShowNewPost(!showNewPost)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            {showNewPost ? "Cancel" : "Share Your Solution"}
          </button>
        </div>

        {/* Search and Filter */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Search by vehicle or issue..."
              className="border border-gray-300 rounded-lg px-4 py-2"
            />
            <select className="border border-gray-300 rounded-lg px-4 py-2">
              <option value="">All Vehicle Makes</option>
              <option value="honda">Honda</option>
              <option value="toyota">Toyota</option>
              <option value="ford">Ford</option>
              <option value="tesla">Tesla</option>
              <option value="jeep">Jeep</option>
            </select>
            <select className="border border-gray-300 rounded-lg px-4 py-2">
              <option value="">Sort By</option>
              <option value="recent">Most Recent</option>
              <option value="popular">Most Popular</option>
              <option value="helpful">Most Helpful</option>
            </select>
          </div>
        </div>

        {/* New Post Form */}
        {showNewPost && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-2xl font-bold mb-4">Share Your Solution</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">
                  Vehicle (Year Make Model)
                </label>
                <input
                  type="text"
                  value={newPost.vehicle}
                  onChange={(e) => setNewPost({ ...newPost, vehicle: e.target.value })}
                  placeholder="e.g., 2018 Honda Accord"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">
                  What was the issue?
                </label>
                <input
                  type="text"
                  value={newPost.issue}
                  onChange={(e) => setNewPost({ ...newPost, issue: e.target.value })}
                  placeholder="e.g., Engine misfiring on cold starts"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">
                  How did you fix it? (Include costs and tips)
                </label>
                <textarea
                  value={newPost.solution}
                  onChange={(e) => setNewPost({ ...newPost, solution: e.target.value })}
                  placeholder="Describe what fixed the problem, what didn't work, costs, and any advice for others..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 h-32 resize-none"
                  required
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Post Solution
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewPost(false)}
                  className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Community Guidelines */}
        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-8">
          <h3 className="font-bold mb-2">📋 Community Guidelines</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Share accurate information based on your actual experience</li>
            <li>• Include costs, parts used, and mechanic recommendations when relevant</li>
            <li>• Be honest about what worked and what didn't</li>
            <li>• Always prioritize safety - recommend professional help for complex repairs</li>
            <li>• Misinformation will result in post removal and account suspension</li>
          </ul>
        </div>

        {/* Posts List */}
        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {post.user.charAt(0)}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-lg">{post.vehicle}</h3>
                      <p className="text-sm text-gray-500">
                        Posted by {post.user} • {post.date}
                      </p>
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="font-semibold text-gray-700 mb-2">Issue: {post.issue}</p>
                    <p className="text-gray-600">{post.solution}</p>
                  </div>

                  <div className="flex items-center gap-6 pt-3 border-t border-gray-200">
                    <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition">
                      <span>👍</span>
                      <span className="text-sm font-semibold">{post.likes} Helpful</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition">
                      <span>💬</span>
                      <span className="text-sm font-semibold">{post.comments} Comments</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition">
                      <span>🔖</span>
                      <span className="text-sm font-semibold">Save</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 bg-blue-50 border border-blue-200 p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Can't Find Your Issue?</h3>
          <p className="text-gray-700 mb-6">
            Try our AI assistant Willy for instant diagnostics, or connect with a certified mechanic
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/ai-assistant"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Ask Willy
            </Link>
            <Link
              href="/mechanics"
              className="bg-white text-blue-600 border-2 border-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Find a Mechanic
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
