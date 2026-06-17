"use client";

import { useState, useCallback } from "react";
import SongInput from "@/components/SongInput";
import ResultCard from "@/components/ResultCard";
import { analyzePlaylist, PlaylistAnalysis } from "@/lib/analyzePlaylist";

export default function Home() {
  const [analysis, setAnalysis] = useState<PlaylistAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSubmit = useCallback((text: string) => {
    setIsAnalyzing(true);

    // 模拟短暂的延迟，让动画有时间展示
    setTimeout(() => {
      const result = analyzePlaylist(text);
      setAnalysis(result);
      setIsAnalyzing(false);

      // 滚动到结果
      setTimeout(() => {
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "smooth",
        });
      }, 100);
    }, 800);
  }, []);

  const handleReset = useCallback(() => {
    setAnalysis(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-dvh flex flex-col">
      {/* ======== Header ======== */}
      <header className="w-full max-w-lg mx-auto pt-10 pb-4 px-4 text-center">
        {/* Logo / 装饰 */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-pink to-neon-purple 
                          flex items-center justify-center animate-float shadow-lg shadow-neon-pink/20">
            <span className="text-white text-lg">⚖️</span>
          </div>
        </div>

        {/* 标题 */}
        {!analysis && (
          <>
            <h1 className="text-4xl font-display font-bold tracking-tight mb-2">
              <span className="text-neon-pink neon-pink">歌单</span>
              <span className="text-text-primary">判官</span>
            </h1>
            <p className="text-sm text-text-secondary leading-relaxed mb-1">
              把你的歌单丢进来，让 AI 闻一闻它到底什么味儿
            </p>
            <p className="text-xs text-muted/50 font-mono">
              PLAYLIST ROAST · 辛辣诊断 · 不含糖
            </p>
          </>
        )}

        {analysis && (
          <>
            <h2
              className="text-lg font-bold text-neon-pink cursor-pointer hover:opacity-80 transition-opacity"
              onClick={handleReset}
            >
              ← 歌单判官
            </h2>
            <p className="text-xs text-muted/50 font-mono mt-1">
              {analysis.songs.length} 首歌已诊断完毕
            </p>
          </>
        )}
      </header>

      {/* ======== Main Content ======== */}
      <main className="flex-1 w-full px-4 pb-16">
        {!analysis && !isAnalyzing && (
          <SongInput onSubmit={handleSubmit} isAnalyzing={false} />
        )}

        {isAnalyzing && (
          <div className="w-full max-w-lg mx-auto flex flex-col items-center justify-center py-20 animate-fade-in">
            {/* 分析动画 */}
            <div className="relative w-20 h-20 mb-6">
              <div
                className="absolute inset-0 rounded-full border-2 border-neon-pink/30 
                            animate-ping"
              />
              <div
                className="absolute inset-2 rounded-full border-2 border-neon-cyan/40 
                            animate-spin"
                style={{ animationDuration: "3s" }}
              />
              <div
                className="absolute inset-4 rounded-full bg-surface flex items-center justify-center"
              >
                <span className="text-2xl animate-pulse">🔬</span>
              </div>
            </div>

            <p className="text-text-secondary text-sm font-mono mb-1">
              正在分析你的音乐DNA...
            </p>
            <p className="text-muted/50 text-xs font-mono">
              闻歌识人 · 以偏概全 · 请稍候
            </p>
          </div>
        )}

        {analysis && (
          <ResultCard analysis={analysis} onReset={handleReset} />
        )}
      </main>

      {/* ======== Footer ======== */}
      <footer className="w-full max-w-lg mx-auto px-4 pb-8 text-center">
        <div className="flex items-center justify-center gap-3 text-[10px] text-muted/30 font-mono">
          <span>PLAYLIST ROAST v0.1</span>
          <span className="text-muted/20">·</span>
          <span>全部计算在浏览器完成</span>
        </div>
      </footer>
    </div>
  );
}
