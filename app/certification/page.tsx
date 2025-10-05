"use client";

import Link from "next/link";
import { useState } from "react";

const certificationRequirements = [
  {
    category: "Required Certifications",
    items: [
      "ASE (Automotive Service Excellence) Certification - At least 2 specialties required",
      "State-issued business license or mobile mechanic permit",
      "Liability insurance (minimum $1M coverage)",
      "Valid driver's license and clean driving record",
    ],
  },
  {
    category: "Experience Requirements",
    items: [
      "Minimum 3 years professional automotive repair experience",
      "Documented work history with verifiable references",
      "Specialization in at least 2 vehicle systems or brands",
      "Continuing education - 10 hours annually required",
    ],
  },
  {
    category: "Background Checks",
    items: [
      "Criminal background check (updated annually)",
      "Verification of all claimed certifications",
      "Business verification and tax ID confirmation",
      "Customer review and complaint history review",
    ],
  },
  {
    category: "Quality Standards",
    items: [
      "Maintain 4.5+ star average rating from customers",
      "Response time under 24 hours for customer inquiries",
      "Warranty on all work performed (minimum 90 days/3,000 miles)",
      "Documented processes for quality control and customer service",
    ],
  },
];

const testQuestions = [
  {
    question: "A customer reports their check engine light is on and the engine is running rough. What is the FIRST diagnostic step?",
    options: [
      "Replace the spark plugs",
      "Scan for diagnostic trouble codes (DTCs) using an OBD-II scanner",
      "Check the air filter",
      "Recommend an engine replacement",
    ],
    correct: 1,
    explanation: "Always start with an OBD-II scan to retrieve diagnostic codes. This provides specific information about what the vehicle's computer has detected.",
  },
  {
    question: "What is the recommended interval for transmission fluid replacement in most vehicles?",
    options: [
      "Every 10,000 miles",
      "Every 30,000-60,000 miles depending on manufacturer specs",
      "Every 100,000 miles",
      "Never needs replacement",
    ],
    correct: 1,
    explanation: "Most manufacturers recommend 30-60k miles, but always consult the owner's manual for specific intervals.",
  },
  {
    question: "A customer describes a squealing noise when braking. What are the most likely causes?",
    options: [
      "Low engine oil",
      "Worn brake pads with wear indicators or glazed brake pads",
      "Bad transmission",
      "Loose gas cap",
    ],
    correct: 1,
    explanation: "Squealing during braking typically indicates worn brake pads. Most pads have metal wear indicators that create this sound.",
  },
  {
    question: "What should you ALWAYS do before working under a lifted vehicle?",
    options: [
      "Start the engine",
      "Remove the wheels",
      "Use jack stands in addition to the lift/jack - never trust hydraulics alone",
      "Disconnect the battery",
    ],
    correct: 2,
    explanation: "Safety first! Always use jack stands. Hydraulic jacks and lifts can fail, and working under a vehicle supported only by hydraulics is extremely dangerous.",
  },
  {
    question: "A customer's vehicle has a parasitic battery drain. What is the proper diagnostic procedure?",
    options: [
      "Replace the battery immediately",
      "Perform a parasitic draw test with ammeter, then isolate the circuit by pulling fuses",
      "Replace the alternator",
      "Tell customer to drive more often",
    ],
    correct: 1,
    explanation: "Use an ammeter to measure current draw with the vehicle off. Normal draw is typically under 50mA. Then systematically pull fuses to identify the problem circuit.",
  },
];

export default function CertificationPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [testStarted, setTestStarted] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    setShowExplanation(true);

    if (index === testQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < testQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setTestCompleted(true);
    }
  };

  const resetTest = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setTestStarted(false);
    setTestCompleted(false);
  };

  const passingScore = Math.ceil(testQuestions.length * 0.8); // 80% to pass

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
            <Link href="/tips" className="hover:text-blue-400">Pro Tips</Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-4">Mechanic Certification Program</h1>
        <p className="text-gray-600 mb-8">
          Our rigorous certification process ensures only qualified, trustworthy mechanics join our platform
        </p>

        {/* Certification Requirements */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Certification Requirements</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {certificationRequirements.map((section, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-4 text-blue-600">{section.category}</h3>
                <ul className="space-y-2">
                  {section.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex gap-2">
                      <span className="text-green-600 font-bold">✓</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Verification Process */}
        <div className="bg-blue-50 border border-blue-200 p-8 rounded-lg mb-12">
          <h2 className="text-2xl font-bold mb-4">Our Verification Process</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-2">📝</div>
              <h4 className="font-bold mb-2">1. Application</h4>
              <p className="text-sm text-gray-600">Submit credentials and work history</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">✅</div>
              <h4 className="font-bold mb-2">2. Verification</h4>
              <p className="text-sm text-gray-600">We verify all certifications and background</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">📚</div>
              <h4 className="font-bold mb-2">3. Assessment</h4>
              <p className="text-sm text-gray-600">Complete technical knowledge test</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🎓</div>
              <h4 className="font-bold mb-2">4. Approval</h4>
              <p className="text-sm text-gray-600">Join our network of certified pros</p>
            </div>
          </div>
        </div>

        {/* Sample Certification Test */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Sample Certification Test</h2>
          <p className="text-gray-600 mb-6">
            This is a preview of our technical assessment. Passing score: {passingScore}/{testQuestions.length} (80%)
          </p>

          {!testStarted && !testCompleted && (
            <div className="text-center">
              <p className="mb-6 text-gray-700">
                This sample test contains {testQuestions.length} questions covering diagnostic procedures, safety, and maintenance knowledge.
              </p>
              <button
                onClick={() => setTestStarted(true)}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Start Sample Test
              </button>
            </div>
          )}

          {testStarted && !testCompleted && (
            <div>
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-gray-600">
                    Question {currentQuestion + 1} of {testQuestions.length}
                  </span>
                  <span className="text-sm font-semibold text-blue-600">
                    Score: {score}/{currentQuestion + (showExplanation ? 1 : 0)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${((currentQuestion + 1) / testQuestions.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-4">{testQuestions[currentQuestion].question}</h3>
                <div className="space-y-3">
                  {testQuestions[currentQuestion].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => !showExplanation && handleAnswer(idx)}
                      disabled={showExplanation}
                      className={`w-full text-left p-4 rounded-lg border-2 transition ${
                        showExplanation
                          ? idx === testQuestions[currentQuestion].correct
                            ? "border-green-500 bg-green-50"
                            : idx === selectedAnswer
                            ? "border-red-500 bg-red-50"
                            : "border-gray-300 bg-gray-50"
                          : "border-gray-300 hover:border-blue-500 hover:bg-blue-50"
                      }`}
                    >
                      {option}
                      {showExplanation && idx === testQuestions[currentQuestion].correct && (
                        <span className="ml-2 text-green-600 font-bold">✓ Correct</span>
                      )}
                      {showExplanation && idx === selectedAnswer && idx !== testQuestions[currentQuestion].correct && (
                        <span className="ml-2 text-red-600 font-bold">✗ Incorrect</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {showExplanation && (
                <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
                  <p className="font-semibold mb-2">Explanation:</p>
                  <p className="text-gray-700">{testQuestions[currentQuestion].explanation}</p>
                </div>
              )}

              {showExplanation && (
                <button
                  onClick={nextQuestion}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  {currentQuestion < testQuestions.length - 1 ? "Next Question" : "Complete Test"}
                </button>
              )}
            </div>
          )}

          {testCompleted && (
            <div className="text-center">
              <div className={`text-6xl mb-4 ${score >= passingScore ? "text-green-600" : "text-red-600"}`}>
                {score >= passingScore ? "🎉" : "📚"}
              </div>
              <h3 className="text-2xl font-bold mb-4">
                {score >= passingScore ? "Congratulations!" : "Keep Studying"}
              </h3>
              <p className="text-xl mb-2">
                Your Score: {score}/{testQuestions.length} ({Math.round((score / testQuestions.length) * 100)}%)
              </p>
              <p className="text-gray-600 mb-6">
                {score >= passingScore
                  ? "You passed the sample test! The actual certification test will be more comprehensive."
                  : "You need at least 80% to pass. Review the explanations and try again."}
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={resetTest}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Retake Test
                </button>
                {score >= passingScore && (
                  <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition">
                    Apply for Certification
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Anti-Misinformation Policy */}
        <div className="mt-12 bg-red-50 border border-red-200 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4 text-red-900">Anti-Misinformation Policy</h2>
          <p className="text-gray-700 mb-4">
            We take accuracy and customer safety seriously. All mechanics on our platform must:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex gap-2">
              <span className="text-red-600 font-bold">•</span>
              <span>Provide honest, accurate diagnoses based on industry best practices</span>
            </li>
            <li className="flex gap-2">
              <span className="text-red-600 font-bold">•</span>
              <span>Never recommend unnecessary repairs or services</span>
            </li>
            <li className="flex gap-2">
              <span className="text-red-600 font-bold">•</span>
              <span>Admit when a problem is outside their expertise and refer to specialists</span>
            </li>
            <li className="flex gap-2">
              <span className="text-red-600 font-bold">•</span>
              <span>Stay current with manufacturer technical service bulletins (TSBs) and recalls</span>
            </li>
            <li className="flex gap-2">
              <span className="text-red-600 font-bold">•</span>
              <span>Face immediate removal from platform for verified misinformation or fraudulent practices</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
