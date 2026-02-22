"use client";

import { useState } from "react";

const PRESETS = [
  { name: "Sunset", colors: ["#f97316", "#ef4444", "#a855f7"] },
  { name: "Ocean", colors: ["#06b6d4", "#3b82f6", "#8b5cf6"] },
  { name: "Forest", colors: ["#22c55e", "#14b8a6", "#06b6d4"] },
  { name: "Fire", colors: ["#ef4444", "#f59e0b", "#eab308"] },
  { name: "Night", colors: ["#1e1b4b", "#312e81", "#4c1d95"] },
  { name: "Candy", colors: ["#ec4899", "#f43f5e", "#f97316"] },
  { name: "Aurora", colors: ["#22c55e", "#06b6d4", "#8b5cf6", "#ec4899"] },
  { name: "Noir", colors: ["#18181b", "#27272a", "#3f3f46"] },
];

export default function Home() {
  const [colors, setColors] = useState(["#3b82f6", "#8b5cf6"]);
  const [angle, setAngle] = useState(135);
  const [type, setType] = useState<"linear" | "radial">("linear");
  const [copied, setCopied] = useState(false);

  const addColor = () => setColors([...colors, "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0")]);
  const removeColor = (idx: number) => { if (colors.length > 2) setColors(colors.filter((_, i) => i !== idx)); };
  const updateColor = (idx: number, value: string) => { const nc = [...colors]; nc[idx] = value; setColors(nc); };

  const gradient = type === "linear"
    ? `linear-gradient(${angle}deg, ${colors.join(", ")})`
    : `radial-gradient(circle, ${colors.join(", ")})`;

  const css = `background: ${gradient};`;
  const tailwind = type === "linear"
    ? `bg-gradient-to-${angle <= 45 ? "t" : angle <= 135 ? "r" : angle <= 225 ? "b" : "l"}`
    : "bg-radial";

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const randomize = () => {
    const count = 2 + Math.floor(Math.random() * 2);
    const newColors = Array.from({ length: count }, () => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0"));
    setColors(newColors);
    setAngle(Math.floor(Math.random() * 360));
  };

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">🎨 Gradient Generator</h1>
          <button onClick={randomize} className="px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 text-sm">🎲 Random</button>
        </div>

        {/* Preview */}
        <div className="rounded-2xl overflow-hidden shadow-2xl" style={{ background: gradient, height: 300 }} />

        <div className="grid grid-cols-3 gap-6">
          {/* Controls */}
          <div className="col-span-2 space-y-4">
            {/* Colors */}
            <div className="bg-white/5 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center">
                <h2 className="font-semibold">Colors</h2>
                <button onClick={addColor} className="text-xs bg-white/10 px-3 py-1 rounded">+ Add</button>
              </div>
              <div className="flex gap-3 flex-wrap">
                {colors.map((color, i) => (
                  <div key={i} className="flex items-center gap-2 bg-white/5 rounded-lg p-2">
                    <input type="color" value={color} onChange={(e) => updateColor(i, e.target.value)}
                      className="w-10 h-10 rounded-lg cursor-pointer" />
                    <input type="text" value={color} onChange={(e) => updateColor(i, e.target.value)}
                      className="w-24 bg-transparent font-mono text-sm border border-white/10 rounded px-2 py-1" />
                    {colors.length > 2 && (
                      <button onClick={() => removeColor(i)} className="text-xs text-red-400 hover:text-red-300">✕</button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Settings */}
            <div className="bg-white/5 rounded-xl p-4 space-y-3">
              <div className="flex gap-3">
                <button onClick={() => setType("linear")}
                  className={`px-4 py-2 rounded-lg text-sm ${type === "linear" ? "bg-blue-600" : "bg-white/10"}`}>
                  Linear
                </button>
                <button onClick={() => setType("radial")}
                  className={`px-4 py-2 rounded-lg text-sm ${type === "radial" ? "bg-blue-600" : "bg-white/10"}`}>
                  Radial
                </button>
              </div>
              {type === "linear" && (
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Angle</span>
                    <span className="font-mono">{angle}°</span>
                  </div>
                  <input type="range" min="0" max="360" value={angle} onChange={(e) => setAngle(parseInt(e.target.value))} className="w-full" />
                </div>
              )}
            </div>

            {/* Code output */}
            <div className="bg-white/5 rounded-xl p-4 space-y-2">
              <h2 className="font-semibold mb-2">Code</h2>
              <div className="flex justify-between items-center bg-black/30 rounded-lg p-3">
                <code className="text-sm text-green-400 font-mono">{css}</code>
                <button onClick={() => copy(css)} className="text-xs bg-white/10 px-3 py-1 rounded">
                  {copied ? "✓" : "Copy"}
                </button>
              </div>
            </div>
          </div>

          {/* Presets */}
          <div className="bg-white/5 rounded-xl p-4">
            <h2 className="font-semibold mb-3">Presets</h2>
            <div className="space-y-2">
              {PRESETS.map((preset) => (
                <button key={preset.name} onClick={() => setColors([...preset.colors])}
                  className="w-full rounded-lg overflow-hidden hover:ring-2 ring-white/30 transition-all">
                  <div className="h-12 rounded-lg" style={{ background: `linear-gradient(135deg, ${preset.colors.join(", ")})` }} />
                  <p className="text-xs text-center py-1">{preset.name}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
