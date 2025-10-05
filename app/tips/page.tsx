import Link from "next/link";

const tips = [
  {
    category: "Maintenance",
    title: "Regular Oil Changes Save Engines",
    content: "Change your oil every 3,000-5,000 miles (or as recommended by your manufacturer). Fresh oil keeps your engine running smoothly and prevents costly damage.",
    difficulty: "Easy",
  },
  {
    category: "Maintenance",
    title: "Check Your Tire Pressure Monthly",
    content: "Properly inflated tires improve fuel efficiency by up to 3% and last longer. Check when tires are cold, and keep a pressure gauge in your glove box.",
    difficulty: "Easy",
  },
  {
    category: "Safety",
    title: "Know Your Warning Lights",
    content: "Red lights = stop driving immediately. Yellow/orange = get it checked soon. Don't ignore that check engine light - small issues become expensive ones.",
    difficulty: "Easy",
  },
  {
    category: "Maintenance",
    title: "Replace Air Filters Regularly",
    content: "A clean air filter improves gas mileage and engine performance. Check it every 12,000 miles - it's an easy DIY job that takes 5 minutes.",
    difficulty: "Easy",
  },
  {
    category: "Winter Care",
    title: "Prepare for Cold Weather",
    content: "Check antifreeze levels, battery health, and tire tread before winter. Keep an emergency kit with blankets, flashlight, and jumper cables in your trunk.",
    difficulty: "Easy",
  },
  {
    category: "Driving Tips",
    title: "Gentle Acceleration Saves Fuel",
    content: "Aggressive driving can lower gas mileage by 33% on the highway. Smooth acceleration and maintaining steady speeds saves money and reduces wear.",
    difficulty: "Easy",
  },
  {
    category: "Maintenance",
    title: "Flush Your Coolant System",
    content: "Replace coolant every 30,000 miles or 2-3 years. Old coolant loses effectiveness and can cause overheating or corrosion in your engine.",
    difficulty: "Medium",
  },
  {
    category: "Brakes",
    title: "Listen to Your Brakes",
    content: "Squeaking, grinding, or vibrating when braking? Don't wait - brake problems get worse (and more expensive) quickly. Have them checked immediately.",
    difficulty: "Easy",
  },
  {
    category: "Battery",
    title: "Clean Battery Terminals",
    content: "Corrosion on battery terminals can prevent your car from starting. Clean them with baking soda and water, then apply petroleum jelly to prevent buildup.",
    difficulty: "Easy",
  },
  {
    category: "Fuel Economy",
    title: "Remove Excess Weight",
    content: "Every 100 pounds in your trunk reduces fuel economy by 1-2%. Clean out unnecessary items to improve gas mileage and performance.",
    difficulty: "Easy",
  },
  {
    category: "Safety",
    title: "Check Lights Monthly",
    content: "Walk around your car once a month to check all lights work - headlights, brake lights, turn signals. A burned-out brake light is dangerous and can get you ticketed.",
    difficulty: "Easy",
  },
  {
    category: "DIY",
    title: "Learn to Jump-Start Your Car",
    content: "Dead battery? Red to positive (+) on both batteries, black to negative (-) on good battery, black to metal ground on dead car. Let it charge 5 minutes before starting.",
    difficulty: "Medium",
  },
];

export default function TipsPage() {
  const categories = Array.from(new Set(tips.map(tip => tip.category)));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-gray-900 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold hover:text-blue-400 transition">🔧 Wit-Wrench</Link>
          <div className="space-x-6">
            <Link href="/" className="hover:text-blue-400">Home</Link>
            <Link href="/mechanics" className="hover:text-blue-400">Find Mechanics</Link>
            <Link href="/ai-assistant" className="hover:text-blue-400">Willy AI</Link>
            <Link href="/community" className="hover:text-blue-400">Community</Link>
            <Link href="/tips" className="text-blue-400">Pro Tips</Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-4">Pro Tips for Every Driver</h1>
        <p className="text-gray-600 mb-8">
          Simple maintenance and driving tips to keep your car running smoothly and save money on repairs
        </p>

        {/* Category Filter */}
        <div className="mb-8 flex gap-3 flex-wrap">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold">
            All Tips
          </button>
          {categories.map((category) => (
            <button key={category} className="bg-white text-gray-700 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50">
              {category}
            </button>
          ))}
        </div>

        {/* Tips Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-3">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {tip.category}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  tip.difficulty === "Easy"
                    ? "bg-green-100 text-green-800"
                    : "bg-yellow-100 text-yellow-800"
                }`}>
                  {tip.difficulty}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-3">{tip.title}</h3>
              <p className="text-gray-600">{tip.content}</p>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 bg-blue-600 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Get Weekly Pro Tips</h3>
          <p className="mb-6">Subscribe to receive expert automotive advice delivered to your inbox</p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
