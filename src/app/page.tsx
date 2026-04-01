"use client";
import { useState } from "react";

export default function JobDescriptionSuitePage() {
  const [roleTitle, setRoleTitle] = useState("");
  const [seniority, setSeniority] = useState("Mid-level");
  const [industry, setIndustry] = useState("");
  const [keyRequirements, setKeyRequirements] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!roleTitle.trim()) return;
    setLoading(true);
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roleTitle, seniority, industry, keyRequirements }),
    });
    const data = await res.json();
    setOutput(data.result || data.error);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-red-950 via-slate-950 to-black text-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-red-300 mb-2">AI Job Description Suite</h1>
        <p className="text-slate-400 mb-8">Create ATS-optimized, compelling job descriptions that attract top talent</p>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-slate-900/60 border border-red-500/20 rounded-2xl p-6 space-y-4">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Job Title *</label>
              <input value={roleTitle} onChange={e => setRoleTitle(e.target.value)} placeholder="e.g., Senior Product Manager"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-red-500" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Seniority</label>
              <select value={seniority} onChange={e => setSeniority(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500">
                {["Entry-level","Mid-level","Senior","Lead","Manager","Director","VP","Executive"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Industry</label>
              <input value={industry} onChange={e => setIndustry(e.target.value)} placeholder="e.g., Technology, Healthcare"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-red-500" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Key Requirements</label>
              <textarea value={keyRequirements} onChange={e => setKeyRequirements(e.target.value)} rows={4}
                placeholder="Core skills, qualifications, experience needed..."
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-red-500 resize-none" />
            </div>
            <button onClick={handleGenerate} disabled={loading}
              className="w-full bg-red-600 hover:bg-red-500 disabled:bg-red-800 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? "Generating..." : "Generate Job Description"}
            </button>
          </div>
          <div className="bg-slate-900/60 border border-red-500/20 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-red-300 mb-4">Job Description</h2>
            {output ? (
              <pre className="text-slate-200 text-sm whitespace-pre-wrap font-sans leading-relaxed max-h-[600px] overflow-y-auto">{output}</pre>
            ) : (
              <div className="text-slate-500 flex items-center justify-center h-64">Job description will appear here...</div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
