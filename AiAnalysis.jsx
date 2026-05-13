import BottomNavbar from "../components/BottomNavbar";

import {
  FaRobot,
  FaBalanceScale,
  FaFileAlt,
  FaBrain,
  FaGavel,
} from "react-icons/fa";

import { useState } from "react";

function AiAnalysis() {

  const [caseText, setCaseText] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState("");

  const analyzeCase = () => {

    if (!caseText) return;

    setLoading(true);

    setTimeout(() => {

      setResult(`
Potential Legal Sections:
• IPC 420
• IPC 406
• IT Act Section 66

AI Legal Summary:
This appears to involve fraudulent financial activity with possible cyber evidence.

Recommended Actions:
• File FIR
• Preserve transaction records
• Collect digital proof

Case Strength:
Strong Civil + Moderate Criminal Grounds

AI Prediction:
High probability of successful investigation if evidence is preserved.
      `);

      setLoading(false);

    }, 2500);

  };

  return (

    <div className="bg-slate-950 min-h-screen text-white pb-32">

      <div className="max-w-5xl mx-auto p-5">

        {/* HERO */}

        <div className="bg-gradient-to-r from-sky-500 to-cyan-500 rounded-3xl p-10 mb-8">

          <div className="flex items-center gap-5 mb-5">

            <FaRobot size={50} />

            <div>

              <h1 className="text-5xl font-bold">

                AI Case Analysis

              </h1>

              <p className="text-slate-100 mt-3 text-lg">

                Smart legal intelligence powered by AI

              </p>

            </div>

          </div>

        </div>

        {/* INPUT */}

        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 mb-8">

          <h2 className="text-3xl font-bold mb-6">

            Describe Legal Case

          </h2>

          <textarea
            rows="10"
            value={caseText}
            onChange={(e) =>
              setCaseText(e.target.value)
            }
            placeholder="Explain the legal situation..."
            className="w-full bg-slate-800 rounded-3xl p-6 outline-none resize-none text-lg"
          />

          <button
            onClick={analyzeCase}
            className="mt-6 bg-sky-500 hover:bg-sky-600 transition px-10 py-5 rounded-2xl text-xl font-bold"
          >

            Analyze Case

          </button>

        </div>

        {/* LOADING */}

        {loading && (

          <div className="bg-slate-900 rounded-3xl p-10 border border-slate-800 text-center">

            <div className="animate-pulse">

              <FaBrain
                className="mx-auto text-sky-400 mb-5"
                size={70}
              />

              <h2 className="text-3xl font-bold">

                AI Processing Legal Data...

              </h2>

            </div>

          </div>

        )}

        {/* RESULT */}

        {result && !loading && (

          <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8">

            <div className="flex items-center gap-4 mb-6">

              <FaBalanceScale
                className="text-sky-400"
                size={35}
              />

              <h2 className="text-4xl font-bold">

                AI Legal Report

              </h2>

            </div>

            <pre className="whitespace-pre-wrap text-slate-300 leading-9 text-lg">

              {result}

            </pre>

          </div>

        )}

      </div>

      <BottomNavbar />

    </div>
  );
}

export default AiAnalysis;