"use client";

import Link from "next/link";
import { useState } from "react";

// Willy's extensive car issues database
const commonIssues = [
  {
    symptom: "car won't start",
    possibleCauses: ["Dead battery", "Faulty starter motor", "Empty fuel tank", "Bad alternator", "Ignition switch failure", "Fuel pump failure"],
    quickFixes: ["Check battery connections and clean terminals", "Try jump-starting the battery", "Verify fuel level and listen for fuel pump", "Check for clicking sound when turning key"],
    maintenance: "Test battery every 6 months, replace every 3-5 years. Keep terminals clean and tight.",
  },
  {
    symptom: "engine overheating",
    possibleCauses: ["Low coolant level", "Broken thermostat", "Radiator leak", "Faulty water pump", "Clogged radiator", "Failed cooling fan"],
    quickFixes: ["Check coolant level when engine is COLD", "Look for visible leaks under car", "Don't drive if temperature is in red zone", "Check if cooling fan runs"],
    maintenance: "Flush coolant every 30,000 miles or 2 years. Inspect hoses for cracks annually.",
  },
  {
    symptom: "check engine light",
    possibleCauses: ["Loose gas cap", "O2 sensor failure", "Catalytic converter issue", "Mass airflow sensor problem", "Spark plug/ignition coil failure", "EVAP system leak"],
    quickFixes: ["Tighten gas cap and drive 50 miles to see if light clears", "Get free OBD-II scan at auto parts store", "Write down the code before resetting", "Don't ignore - small issues become expensive"],
    maintenance: "Address check engine lights promptly. Replace O2 sensors every 60-90k miles.",
  },
  {
    symptom: "strange noises",
    possibleCauses: ["Worn brake pads (squealing)", "Loose exhaust (rattling)", "Bad wheel bearing (humming)", "Low power steering fluid (whining)", "CV joint failure (clicking when turning)"],
    quickFixes: ["Identify exactly where noise comes from", "Check all fluid levels", "Inspect brake pads through wheel spokes", "Note when noise occurs (turning, braking, accelerating)"],
    maintenance: "Replace brake pads every 40k miles. Grease CV joints during service. Check power steering fluid monthly.",
  },
  {
    symptom: "poor fuel economy",
    possibleCauses: ["Dirty air filter", "Under-inflated tires", "Worn spark plugs", "Faulty O2 sensor", "Excessive idling", "Aggressive driving habits"],
    quickFixes: ["Check and inflate tires to proper PSI", "Replace air filter if dirty", "Reduce aggressive acceleration", "Combine short trips"],
    maintenance: "Replace air filter every 12-15k miles. Check tire pressure monthly. Replace spark plugs per manufacturer schedule.",
  },
  {
    symptom: "vibration while driving",
    possibleCauses: ["Unbalanced wheels", "Warped brake rotors", "Worn suspension components", "Bad CV axle", "Misaligned wheels"],
    quickFixes: ["Note when vibration occurs (braking, accelerating, constant speed)", "Check for uneven tire wear", "Ensure lug nuts are tight"],
    maintenance: "Balance and rotate tires every 6k miles. Alignment check annually or after hitting potholes.",
  },
  {
    symptom: "brake problems",
    possibleCauses: ["Worn brake pads", "Air in brake lines", "Low brake fluid", "Warped rotors", "Stuck caliper"],
    quickFixes: ["Check brake fluid level", "Listen for grinding or squealing", "Test brake pedal feel (spongy = air in lines)", "NEVER ignore brake issues"],
    maintenance: "Replace brake pads every 40k miles. Flush brake fluid every 3 years. Inspect rotors at every brake job.",
  },
  {
    symptom: "transmission issues",
    possibleCauses: ["Low transmission fluid", "Worn clutch (manual)", "Failing torque converter (automatic)", "Transmission solenoid failure", "Dirty transmission fluid"],
    quickFixes: ["Check transmission fluid level and color", "Note if slipping occurs during shifts", "Check for leaks under vehicle", "Avoid driving if slipping badly"],
    maintenance: "Change transmission fluid every 30-60k miles. Never overfill. Use manufacturer-specified fluid only.",
  },
];

export default function AIAssistantPage() {
  const [userInput, setUserInput] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simple keyword matching AI simulation
    setTimeout(() => {
      const input = userInput.toLowerCase();
      let foundMatch = false;

      for (const issue of commonIssues) {
        if (input.includes(issue.symptom)) {
          setResponse(`
👋 **Hey there! I'm Willy, your automotive assistant!**

🔍 **Issue Detected: ${issue.symptom.toUpperCase()}**

**Possible Causes:**
${issue.possibleCauses.map((cause, idx) => `${idx + 1}. ${cause}`).join('\n')}

**Quick Fixes You Can Try:**
${issue.quickFixes.map((fix, idx) => `${idx + 1}. ${fix}`).join('\n')}

🔧 **Maintenance Tip:**
${issue.maintenance}

⚠️ **Important:** If these steps don't help or you're unsure, please consult with one of our certified mechanics for a professional diagnosis. Safety first!
          `);
          foundMatch = true;
          break;
        }
      }

      if (!foundMatch) {
        setResponse(`
👋 **Hey there! I'm Willy, your automotive assistant!**

I couldn't find a specific match for your issue, but don't worry! Here's what I recommend:

1. **Describe the problem in more detail** - When did it start? What sounds/smells/behaviors are you noticing?
2. **Check the basics** - Fluid levels, tire pressure, warning lights, recent maintenance
3. **Safety first** - If you hear grinding, see smoke, smell burning, or notice fluid leaks, stop driving immediately

💡 **Pro Tip:** Many issues can be prevented with regular maintenance:
- Oil changes every 3,000-5,000 miles
- Tire rotation every 6,000 miles
- Fluid level checks monthly
- Visual inspection of belts and hoses annually

For complex issues or safety concerns, I recommend connecting with one of our certified mechanics who specialize in your vehicle make and model!
        `);
      }

      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-gray-900 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold hover:text-blue-400 transition">🔧 Wit-Wrench</Link>
          <div className="space-x-6">
            <Link href="/" className="hover:text-blue-400">Home</Link>
            <Link href="/mechanics" className="hover:text-blue-400">Find Mechanics</Link>
            <Link href="/ai-assistant" className="text-blue-400">Willy AI</Link>
            <Link href="/community" className="hover:text-blue-400">Community</Link>
            <Link href="/tips" className="hover:text-blue-400">Pro Tips</Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-6xl">🤖</div>
            <div>
              <h1 className="text-4xl font-bold">Meet Willy</h1>
              <p className="text-xl text-blue-600 font-semibold">Your AI Automotive Assistant</p>
            </div>
          </div>
          <p className="text-gray-600 mb-8">
            Describe your car issue and get instant diagnostics, maintenance tips, and solutions. For complex problems, Willy will connect you with certified mechanics who specialize in your vehicle.
          </p>

          {/* Input Form */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <form onSubmit={handleSubmit}>
              <label htmlFor="issue" className="block text-sm font-semibold mb-2">
                What's wrong with your car?
              </label>
              <textarea
                id="issue"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="e.g., My car won't start, making a weird noise, check engine light is on..."
                className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 h-32 resize-none"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 w-full"
              >
                {loading ? "Analyzing..." : "Get Diagnosis"}
              </button>
            </form>
          </div>

          {/* Response */}
          {response && (
            <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">🤖</div>
                <h3 className="text-xl font-bold">Willy's Analysis:</h3>
              </div>
              <div className="whitespace-pre-line text-gray-800">{response}</div>
              <div className="mt-6 pt-6 border-t border-blue-200">
                <Link
                  href="/mechanics"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition inline-block"
                >
                  Find a Certified Mechanic for Your Vehicle
                </Link>
              </div>
            </div>
          )}

          {/* Common Issues Quick Links */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-4">Common Issues</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {commonIssues.map((issue, idx) => (
                <button
                  key={idx}
                  onClick={() => setUserInput(`My ${issue.symptom}`)}
                  className="text-left p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  {issue.symptom.charAt(0).toUpperCase() + issue.symptom.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
