"use client";

import { PlaylistAnalysis } from "@/lib/analyzePlaylist";
import StyleTag from "./StyleTag";
import ShareCard from "./ShareCard";
import { useState, useRef } from "react";

interface ResultCardProps {
  analysis: PlaylistAnalysis;
  onReset: () => void;
}

export default function ResultCard({ analysis, onReset }: ResultCardProps) {
  const [showShare, setShowShare] = useState(false);
  const shareRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full max-w-lg mx-auto animate-slide-up space-y-6">
      {/* ======== 诊断结果卡片 ======== */}
      <div className="card-noisy bg-card rounded-2xl p-6 diagonal-stripes noise-overlay">
        {/* 称号 */}
        <div className="text-center mb-6">
          <p className="text-xs text-muted uppercase tracking-[0.2em] font-mono mb-2">
            ━━ 诊断结果 ━━
          </p>
          <h2
            className="text-2xl sm:text-3xl font-display font-bold text-neon-pink 
                       neon-pink leading-tight glitch-text"
            data-text={analysis.title}
          >
            {analysis.title}
          </h2>
        </div>

        {/* 分隔线 */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <span className="text-[10px] text-muted/40 font-mono">ROAST</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        {/* 点评 */}
        <div className="mb-6 px-2">
          <div className="flex gap-3">
            <span className="text-neon-cyan text-lg shrink-0 mt-0.5">“</span>
            <p className="text-text-secondary text-sm leading-relaxed italic">
              {analysis.comment}
            </p>
            <span className="text-neon-cyan text-lg shrink-0 self-end mb-0.5">”</span>
          </div>
        </div>

        {/* 风格标签 */}
        <div className="mb-5">
          <p className="text-[10px] text-muted/50 uppercase tracking-wider font-mono mb-2.5">
            风格标签
          </p>
          <div className="flex flex-wrap gap-2">
            {analysis.styleTags.map((tag, i) => (
              <StyleTag key={tag} tag={tag} index={i} />
            ))}
          </div>
        </div>

        {/* 数据统计 */}
        <div className="flex items-center justify-between text-[10px] text-muted/40 font-mono">
          <span>
            解析 {analysis.songs.length} 首歌 · 命中{" "}
            {Object.keys(analysis.tagCounts).filter((t) => analysis.tagCounts[t] > 0).length} 个标签
          </span>
        </div>
      </div>

      {/* ======== 操作按钮 ======== */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => setShowShare(!showShare)}
          className="px-5 py-2.5 rounded-xl text-sm font-medium
                     bg-neon-pink/10 text-neon-pink border border-neon-pink/25
                     hover:bg-neon-pink/20 active:scale-95 transition-all duration-200"
        >
          {showShare ? "收起分享卡" : "📸 分享卡片"}
        </button>
        <button
          onClick={onReset}
          className="px-5 py-2.5 rounded-xl text-sm font-medium
                     bg-surface text-text-secondary border border-border
                     hover:border-muted hover:text-text-primary
                     active:scale-95 transition-all duration-200"
        >
          再判一个
        </button>
      </div>

      {/* ======== 分享卡片 ======== */}
      {showShare && (
        <div ref={shareRef}>
          <ShareCard analysis={analysis} />
        </div>
      )}
    </div>
  );
}
