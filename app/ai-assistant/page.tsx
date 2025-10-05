"use client";

import Link from "next/link";
import { useState } from "react";

// Common car issues database
const commonIssues = [
  {
    symptom: "car won't start",
    possibleCauses: ["Dead battery", "Faulty starter", "Empty fuel tank", "Bad alternator"],
    quickFixes: ["Check battery connections", "Try jump-starting", "Verify fuel level"],
  },
  {
    symptom: "engine overheating",
    possibleCauses: ["Low coolant", "Broken thermostat", "Radiator leak", "Faulty water pump"],
    quickFixes: ["Check coolant level", "Look for visible leaks", "Don't drive if temperature is in red zone"],
  },
  {
    symptom: "check engine light",
    possibleCauses: ["Loose gas cap", "O2 sensor failure", "Catalytic converter issue", "Mass airflow sensor problem"],
    quickFixes: ["Tighten gas cap", "Get OBD-II scan at auto parts store", "Avoid ignoring - can cause more damage"],
  },
  {
    symptom: "strange noises",
    possibleCauses: ["Worn brake pads", "Loose exhaust", "Bad wheel bearing", "Low power steering fluid"],
    quickFixes: ["Identify where noise comes from", "Check fluid levels", "Inspect brake pads visually"],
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
🔍 **Issue Detected: ${issue.symptom.toUpperCase()}**

**Possible Causes:**
${issue.possibleCauses.map((cause, idx) => `${idx + 1}. ${cause}`).join('\n')}

**Quick Fixes You Can Try:**
${issue.quickFixes.map((fix, idx) => `${idx + 1}. ${fix}`).join('\n')}

⚠️ **Important:** If these steps don't help or you're unsure, please consult with one of our certified mechanics for a professional diagnosis.
          `);
          foundMatch = true;
          break;
        }
      }

      if (!foundMatch) {
        setResponse(`
I couldn't find a specific match for your issue. Here's what I recommend:

1. **Describe the problem in more detail** - When did it start? What sounds/smells/behaviors are you noticing?
2. **Check the basics** - Fluid levels, tire pressure, warning lights
3. **Safety first** - If you hear grinding, see smoke, or smell burning, stop driving immediately

For complex issues or safety concerns, I recommend connecting with one of our certified mechanics who can provide expert diagnosis.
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
          <Link href="/" className="text-2xl font-bold">🔧 Wit-Wrench</Link>
          <div className="space-x-6">
            <Link href="/" className="hover:text-blue-400">Home</Link>
            <Link href="/mechanics" className="hover:text-blue-400">Find Mechanics</Link>
            <Link href="/ai-assistant" className="text-blue-400">AI Assistant</Link>
            <Link href="/tips" className="hover:text-blue-400">Pro Tips</Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">AI Diagnostic Assistant</h1>
          <p className="text-gray-600 mb-8">
            Describe your car issue and get instant suggestions. For complex problems, we'll connect you with a certified mechanic.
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
              <h3 className="text-xl font-bold mb-4">AI Analysis:</h3>
              <div className="whitespace-pre-line text-gray-800">{response}</div>
              <div className="mt-6 pt-6 border-t border-blue-200">
                <Link
                  href="/mechanics"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition inline-block"
                >
                  Find a Certified Mechanic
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
