import React from "react";
import { cn } from "@/lib/utils";

interface LaptopMockupProps {
  type?: string;
  title?: string;
  className?: string;
  imageUrl?: string;
}

export function LaptopMockup({
  type = "dashboard",
  title = "Project Dashboard",
  className = "",
  imageUrl,
}: LaptopMockupProps) {
  return (
    <div className={cn("w-full select-none", className)}>
      {/* Laptop Upper Display Frame */}
      <div className="relative rounded-t-xl sm:rounded-t-2xl bg-[#131219] p-1.5 sm:p-2 border border-[#E9DDFB]/30 dark:border-zinc-700/60 shadow-xl">
        {/* Webcam / Notch Dot */}
        <div className="flex items-center justify-center pb-1">
          <div className="w-1.5 h-1.5 rounded-full bg-[#0a0a0f] ring-1 ring-zinc-700/60 shadow-inner flex items-center justify-center">
            <span className="w-0.5 h-0.5 rounded-full bg-zinc-600" />
          </div>
        </div>

        {/* Screen Display Area */}
        <div className="relative w-full aspect-[16/10] bg-[#0c0817] rounded-lg sm:rounded-xl overflow-hidden border border-zinc-800/90 shadow-inner">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            renderScreenContent(type, title)
          )}
        </div>
      </div>

      {/* Laptop Lower Base / Chassis */}
      <div className="relative h-2 sm:h-2.5 bg-gradient-to-b from-[#2d2c38] via-[#1c1b24] to-[#100f16] rounded-b-md mx-[-5px] sm:mx-[-7px] shadow-lg border-t border-zinc-600/50 flex justify-center items-start">
        {/* Thumb Opening Notch */}
        <div className="w-12 sm:w-16 h-1 bg-[#09080e] rounded-b-sm border-t border-zinc-800/70" />
      </div>

      {/* Surface Ambient Glow / Shadow under laptop */}
      <div className="w-4/5 h-2 mx-auto bg-purple-300/40 dark:bg-purple-950/40 blur-md rounded-full mt-1" />
    </div>
  );
}

function renderScreenContent(type: string, title: string) {
  switch (type) {
    case "aibuddy":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#120a24] via-[#090414] to-[#180a2f] text-white flex select-none text-[8px] sm:text-[9px]">
          {/* Sidebar */}
          <div className="w-[30%] bg-[#0e071c]/95 border-r border-purple-900/40 p-2 sm:p-2.5 flex flex-col justify-between shrink-0">
            <div className="space-y-2">
              {/* Brand Logo & Name */}
              <div className="flex items-center gap-1.5">
                <div className="w-3.5 h-3.5 rounded-md bg-gradient-to-tr from-purple-600 to-fuchsia-400 flex items-center justify-center text-[7px] font-extrabold shadow-sm">
                  ⚡
                </div>
                <span className="font-bold text-[9px] sm:text-[10px] tracking-tight text-white">
                  AI Buddy
                </span>
              </div>

              {/* Nav Items */}
              <div className="space-y-0.5">
                <div className="px-2 py-0.5 rounded-md bg-purple-600/30 text-purple-200 border border-purple-500/30 font-semibold text-[7px] sm:text-[8px] flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-purple-400" />
                  Home
                </div>
                {[
                  "Chat",
                  "Code Generator",
                  "Image Generator",
                  "Video Generator",
                  "Audio Generator",
                  "PDF Summarizer",
                  "YouTube Summarizer",
                ].map((item) => (
                  <div
                    key={item}
                    className="px-2 py-0.5 text-zinc-400 text-[6.5px] sm:text-[7.5px] truncate hover:text-zinc-200 cursor-default"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main workspace */}
          <div className="flex-1 p-2 sm:p-3 flex flex-col justify-between overflow-hidden relative">
            {/* Glowing 3D Violet Orb Graphic */}
            <div className="absolute -right-3 top-2 w-24 h-24 sm:w-32 sm:h-32 rounded-full pointer-events-none">
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-purple-600/70 via-fuchsia-500/50 to-indigo-900/60 blur-[1px] shadow-[0_0_25px_rgba(168,85,247,0.5)] flex items-center justify-center">
                <div className="w-3/4 h-3/4 rounded-full border border-fuchsia-300/40 opacity-70 animate-pulse" />
              </div>
            </div>

            {/* Hero Text */}
            <div className="relative z-10 max-w-[65%] space-y-1">
              <h4 className="text-[9.5px] sm:text-[11.5px] font-extrabold text-white leading-tight">
                Your AI Companion for Content, Code and More
              </h4>
              <p className="text-[6.5px] sm:text-[7.5px] text-purple-200/70 line-clamp-2 leading-relaxed">
                Chat, generate code, create media, summarize PDFs and YouTube videos.
              </p>
              <div className="pt-0.5">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-[6.5px] sm:text-[7.5px] font-semibold shadow-xs">
                  <span>Get Started</span>
                  <span>→</span>
                </span>
              </div>
            </div>

            {/* Bottom 3 Mini Cards */}
            <div className="relative z-10 grid grid-cols-3 gap-1 pt-1">
              <div className="p-1 sm:p-1.5 rounded-md bg-purple-950/70 border border-purple-800/40 text-center">
                <div className="text-[8px] sm:text-[9px] mb-0.5">💬</div>
                <div className="text-[6.5px] sm:text-[7.5px] font-semibold text-white">Chat</div>
              </div>
              <div className="p-1 sm:p-1.5 rounded-md bg-emerald-950/70 border border-emerald-800/40 text-center">
                <div className="text-[8px] sm:text-[9px] mb-0.5">💻</div>
                <div className="text-[6.5px] sm:text-[7.5px] font-semibold text-white">Generate Code</div>
              </div>
              <div className="p-1 sm:p-1.5 rounded-md bg-rose-950/70 border border-rose-800/40 text-center">
                <div className="text-[8px] sm:text-[9px] mb-0.5">🎨</div>
                <div className="text-[6.5px] sm:text-[7.5px] font-semibold text-white">Create Image</div>
              </div>
            </div>
          </div>
        </div>
      );

    case "energy":
      return (
        <div className="w-full h-full bg-[#0a0515] text-white flex flex-col select-none text-[8px]">
          {/* Top Navbar */}
          <div className="flex items-center justify-between px-2.5 py-1 border-b border-purple-900/30 bg-[#0e071c]/95">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-purple-600 flex items-center justify-center text-[7px] font-bold">
                ⚡
              </div>
              <span className="font-bold text-[8.5px] sm:text-[9.5px] text-white">
                Renewalytics
              </span>
              <span className="text-zinc-600 text-[8px]">|</span>
              <span className="text-zinc-300 font-medium text-[7.5px] sm:text-[8px]">
                Forecasting Dashboard
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[6.5px] sm:text-[7.5px] text-zinc-400">
              <span className="px-1.5 py-0.5 rounded bg-zinc-800/80 text-zinc-300">
                Plant: Sindhari (50) ▾
              </span>
              <span className="px-1.5 py-0.5 rounded bg-zinc-800/80 text-zinc-300">
                Date: Oct 28, 2026 ▾
              </span>
            </div>
          </div>

          <div className="flex-1 flex overflow-hidden">
            {/* Sidebar */}
            <div className="w-[18%] bg-[#0e071c]/70 border-r border-purple-900/30 p-1.5 space-y-0.5 shrink-0">
              <div className="px-1 py-0.5 rounded bg-purple-600/30 text-purple-200 font-semibold text-[6.5px] sm:text-[7px]">
                Dashboard
              </div>
              {["Forecasting", "SCADA", "Reports", "Plants", "Settings"].map((item) => (
                <div
                  key={item}
                  className="px-1 py-0.5 text-zinc-400 text-[6.5px] sm:text-[7px] truncate"
                >
                  {item}
                </div>
              ))}
            </div>

            {/* Main Area */}
            <div className="flex-1 p-1.5 sm:p-2 flex flex-col justify-between overflow-hidden">
              {/* 4 Metric Cards */}
              <div className="grid grid-cols-4 gap-1">
                <div className="p-1 rounded bg-purple-950/40 border border-purple-900/30">
                  <div className="text-[8px] sm:text-[10px] font-bold text-white">50.0 MW</div>
                  <div className="text-[5.5px] sm:text-[6.5px] text-zinc-400 truncate">Plant Capacity</div>
                </div>
                <div className="p-1 rounded bg-purple-950/40 border border-purple-900/30">
                  <div className="text-[8px] sm:text-[10px] font-bold text-white">32.4 MW</div>
                  <div className="text-[5.5px] sm:text-[6.5px] text-zinc-400 truncate">AC Power</div>
                </div>
                <div className="p-1 rounded bg-purple-950/40 border border-purple-900/30">
                  <div className="text-[8px] sm:text-[10px] font-bold text-white">238.6 MWh</div>
                  <div className="text-[5.5px] sm:text-[6.5px] text-zinc-400 truncate">Generation</div>
                </div>
                <div className="p-1 rounded bg-purple-950/40 border border-purple-900/30">
                  <div className="text-[8px] sm:text-[10px] font-bold text-white">96.8%</div>
                  <div className="text-[5.5px] sm:text-[6.5px] text-zinc-400 truncate">PR</div>
                </div>
              </div>

              {/* Chart */}
              <div className="mt-1 p-1 sm:p-1.5 rounded-lg bg-[#0d0718] border border-purple-900/30 flex-1 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[6.5px] sm:text-[7.5px] mb-0.5">
                  <span className="font-semibold text-white">Generation vs Forecast</span>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 text-emerald-400">
                      <span className="w-1 h-1 rounded-full bg-emerald-400" /> Actual
                    </span>
                    <span className="flex items-center gap-1 text-blue-400">
                      <span className="w-1 h-1 rounded-full bg-blue-400" /> Forecast
                    </span>
                  </div>
                </div>
                {/* SVG Curves */}
                <div className="h-12 sm:h-14 w-full relative">
                  <svg viewBox="0 0 300 70" className="w-full h-full overflow-visible">
                    <line x1="0" y1="18" x2="300" y2="18" stroke="#251a3a" strokeDasharray="2 2" />
                    <line x1="0" y1="36" x2="300" y2="36" stroke="#251a3a" strokeDasharray="2 2" />
                    <line x1="0" y1="54" x2="300" y2="54" stroke="#251a3a" strokeDasharray="2 2" />
                    {/* Forecast Line (Blue) */}
                    <path
                      d="M 5 65 Q 70 65 105 40 Q 150 12 185 35 Q 225 65 295 65"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="2"
                    />
                    {/* Actual Line (Green) */}
                    <path
                      d="M 5 65 Q 70 65 110 48 Q 155 20 185 40 Q 225 65 295 65"
                      fill="none"
                      stroke="#22c55e"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                {/* X Axis */}
                <div className="flex justify-between text-[5.5px] sm:text-[6.5px] text-zinc-500 pt-0.5">
                  <span>00:00</span>
                  <span>04:00</span>
                  <span>08:00</span>
                  <span>12:00</span>
                  <span>16:00</span>
                  <span>20:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "scada":
      return (
        <div className="w-full h-full bg-[#0a0515] text-white flex flex-col select-none text-[8px]">
          {/* Top Navbar */}
          <div className="flex items-center justify-between px-2.5 py-1 border-b border-purple-900/30 bg-[#0e071c]/95">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-violet-600 flex items-center justify-center text-[7px] font-bold">
                🔄
              </div>
              <span className="font-bold text-[8.5px] sm:text-[9.5px] text-white">
                RealSync
              </span>
              <span className="text-zinc-600 text-[8px]">|</span>
              <span className="text-zinc-300 font-medium text-[7.5px] sm:text-[8px]">
                Sindhari Solar + BESS Plant
              </span>
            </div>
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-[6.5px] sm:text-[7px] text-emerald-400 font-medium">
              <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
              <span>Live Data</span>
            </div>
          </div>

          <div className="flex-1 flex overflow-hidden">
            {/* Sidebar */}
            <div className="w-[18%] bg-[#0e071c]/70 border-r border-purple-900/30 p-1.5 space-y-0.5 shrink-0">
              <div className="px-1 py-0.5 rounded bg-purple-600/30 text-purple-200 font-semibold text-[6.5px] sm:text-[7px]">
                Portfolio
              </div>
              {["Plants", "Devices", "Telemetry", "Reports", "Alerts"].map((item) => (
                <div
                  key={item}
                  className="px-1 py-0.5 text-zinc-400 text-[6.5px] sm:text-[7px] truncate"
                >
                  {item}
                </div>
              ))}
            </div>

            {/* Main Area */}
            <div className="flex-1 p-1.5 sm:p-2 flex flex-col justify-between overflow-hidden">
              {/* 4 Metric Cards */}
              <div className="grid grid-cols-4 gap-1">
                <div className="p-1 rounded bg-purple-950/40 border border-purple-900/30">
                  <div className="text-[8px] sm:text-[10px] font-bold text-white">32.4 MW</div>
                  <div className="text-[5.5px] sm:text-[6.5px] text-zinc-400 truncate">AC Power</div>
                </div>
                <div className="p-1 rounded bg-purple-950/40 border border-purple-900/30">
                  <div className="text-[8px] sm:text-[10px] font-bold text-white">238.6 MWh</div>
                  <div className="text-[5.5px] sm:text-[6.5px] text-zinc-400 truncate">Generation</div>
                </div>
                <div className="p-1 rounded bg-purple-950/40 border border-purple-900/30">
                  <div className="text-[8px] sm:text-[10px] font-bold text-white">96.8%</div>
                  <div className="text-[5.5px] sm:text-[6.5px] text-zinc-400 truncate">PR</div>
                </div>
                <div className="p-1 rounded bg-purple-950/40 border border-purple-900/30">
                  <div className="text-[8px] sm:text-[10px] font-bold text-white">16</div>
                  <div className="text-[5.5px] sm:text-[6.5px] text-zinc-400 truncate">Inverters</div>
                </div>
              </div>

              {/* Generation Chart */}
              <div className="mt-1 p-1 sm:p-1.5 rounded-lg bg-[#0d0718] border border-purple-900/30 flex-1 flex flex-col justify-between">
                <div className="text-[6.5px] sm:text-[7.5px] font-semibold text-white mb-0.5">
                  Generation (MW)
                </div>
                {/* SVG Purple Filled Area */}
                <div className="h-12 sm:h-14 w-full relative">
                  <svg viewBox="0 0 300 70" className="w-full h-full overflow-visible">
                    <defs>
                      <linearGradient id="purpleAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#a855f7" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="#6b21a8" stopOpacity="0.05" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 5 65 Q 85 65 115 45 Q 150 15 180 32 Q 215 65 295 65 Z"
                      fill="url(#purpleAreaGrad)"
                    />
                    <path
                      d="M 5 65 Q 85 65 115 45 Q 150 15 180 32 Q 215 65 295 65"
                      fill="none"
                      stroke="#c084fc"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                {/* X Axis */}
                <div className="flex justify-between text-[5.5px] sm:text-[6.5px] text-zinc-500 pt-0.5">
                  <span>00:00</span>
                  <span>02:00</span>
                  <span>06:00</span>
                  <span>08:00</span>
                  <span>12:00</span>
                  <span>15:00</span>
                  <span>18:00</span>
                  <span>22:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full h-full bg-[#0d0719] p-3 text-white flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-purple-900/40 pb-1.5">
            <span className="font-bold text-[10px] text-white">{title}</span>
            <span className="text-[8px] px-1.5 py-0.5 rounded bg-purple-950/60 text-purple-300 border border-purple-800/40">
              Live Console
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 py-1">
            <div className="p-1.5 rounded bg-purple-950/30 border border-purple-900/30 text-center">
              <div className="text-[9px] font-bold text-white">99.9%</div>
              <div className="text-[6.5px] text-zinc-400">Uptime</div>
            </div>
            <div className="p-1.5 rounded bg-purple-950/30 border border-purple-900/30 text-center">
              <div className="text-[9px] font-bold text-white">12.4k</div>
              <div className="text-[6.5px] text-zinc-400">Events/s</div>
            </div>
            <div className="p-1.5 rounded bg-purple-950/30 border border-purple-900/30 text-center">
              <div className="text-[9px] font-bold text-white">&lt;45ms</div>
              <div className="text-[6.5px] text-zinc-400">Latency</div>
            </div>
          </div>
          <div className="h-10 rounded bg-[#090412] border border-purple-900/30 p-1 flex items-end gap-1">
            {[30, 45, 60, 40, 75, 90, 65, 80, 95].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className="flex-1 bg-gradient-to-t from-purple-700 to-indigo-500 rounded-t-sm"
              />
            ))}
          </div>
        </div>
      );
  }
}
