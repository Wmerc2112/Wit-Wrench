import Link from "next/link";

// Sample mechanic data - in production, this would come from a database
const mechanics = [
  {
    id: 1,
    name: "Mike's Auto Repair",
    certifications: ["ASE Certified", "Master Technician"],
    specialties: ["Engine Diagnostics", "Transmission", "Electrical Systems"],
    location: "Downtown",
    rating: 4.8,
    yearsExperience: 15,
  },
  {
    id: 2,
    name: "Sarah's Mobile Mechanics",
    certifications: ["ASE Certified", "Hybrid Specialist"],
    specialties: ["Brakes", "Hybrid Vehicles", "General Maintenance"],
    location: "Westside",
    rating: 4.9,
    yearsExperience: 10,
  },
  {
    id: 3,
    name: "Quick Fix Auto",
    certifications: ["ASE Certified"],
    specialties: ["AC Repair", "Oil Changes", "Tire Service"],
    location: "Eastside",
    rating: 4.7,
    yearsExperience: 8,
  },
];

export default function MechanicsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-gray-900 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">🔧 Wit-Wrench</Link>
          <div className="space-x-6">
            <Link href="/" className="hover:text-blue-400">Home</Link>
            <Link href="/mechanics" className="text-blue-400">Find Mechanics</Link>
            <Link href="/ai-assistant" className="hover:text-blue-400">AI Assistant</Link>
            <Link href="/tips" className="hover:text-blue-400">Pro Tips</Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Certified Mechanics Directory</h1>

        {/* Search/Filter Section */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Search by name or specialty..."
              className="border border-gray-300 rounded-lg px-4 py-2"
            />
            <select className="border border-gray-300 rounded-lg px-4 py-2">
              <option value="">All Locations</option>
              <option value="downtown">Downtown</option>
              <option value="westside">Westside</option>
              <option value="eastside">Eastside</option>
            </select>
            <select className="border border-gray-300 rounded-lg px-4 py-2">
              <option value="">All Specialties</option>
              <option value="engine">Engine Diagnostics</option>
              <option value="brakes">Brakes</option>
              <option value="electrical">Electrical Systems</option>
              <option value="transmission">Transmission</option>
            </select>
          </div>
        </div>

        {/* Mechanics List */}
        <div className="space-y-6">
          {mechanics.map((mechanic) => (
            <div key={mechanic.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">{mechanic.name}</h2>
                  <div className="flex items-center mb-3">
                    <span className="text-yellow-500 text-xl mr-2">★</span>
                    <span className="font-semibold">{mechanic.rating}</span>
                    <span className="text-gray-500 ml-2">({mechanic.yearsExperience} years experience)</span>
                  </div>

                  <div className="mb-3">
                    <p className="text-sm text-gray-600 mb-1">Certifications:</p>
                    <div className="flex gap-2">
                      {mechanic.certifications.map((cert, idx) => (
                        <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="text-sm text-gray-600 mb-1">Specialties:</p>
                    <div className="flex gap-2 flex-wrap">
                      {mechanic.specialties.map((specialty, idx) => (
                        <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-gray-600">📍 {mechanic.location}</p>
                </div>

                <div className="ml-6">
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                    Contact
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Are You a Mechanic? */}
        <div className="mt-12 bg-blue-600 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Are You a Certified Mechanic?</h3>
          <p className="mb-6">Join our platform and connect with customers who need your expertise</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Register as a Mechanic
          </button>
        </div>
      </div>
    </div>
  );
}
