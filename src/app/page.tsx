"use client";

import { useState, useCallback } from "react";
import SongInput, { InputMode } from "@/components/SongInput";
import ResultCard from "@/components/ResultCard";
import { analyzePlaylist, PlaylistAnalysis } from "@/lib/analyzePlaylist";

export default function Home() {
  const [analysis, setAnalysis] = useState<PlaylistAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [mode, setMode] = useState<InputMode>("text");
  const [fetchError, setFetchError] = useState<string | null>(null);

  /** 文本模式：直接分析 */
  const handleSubmit = useCallback((text: string) => {
    setFetchError(null);
    setIsAnalyzing(true);

    setTimeout(() => {
      const result = analyzePlaylist(text);
      setAnalysis(result);
      setIsAnalyzing(false);

      setTimeout(() => {
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "smooth",
        });
      }, 100);
    }, 800);
  }, []);

  /** URL 模式：先抓取再分析 */
  const handleUrlSubmit = useCallback(async (url: string) => {
    setFetchError(null);
    setIsAnalyzing(true);

    try {
      const res = await fetch(
        `/api/fetch-playlist?url=${encodeURIComponent(url)}`
      );
      const data = await res.json();

      if (!data.success) {
        setFetchError(data.error || "获取歌单失败，请检查链接是否正确");
        setIsAnalyzing(false);
        return;
      }

      // 将歌曲列表转为文本格式喂给分析引擎
      const text = data.songs
        .map((s: { artist: string; title: string }) => `${s.artist} - ${s.title}`)
        .join("\n");

      if (!text.trim()) {
        setFetchError("歌单是空的，里面没有歌曲");
        setIsAnalyzing(false);
        return;
      }

      // 短暂延迟让动画展示
      setTimeout(() => {
        const result = analyzePlaylist(text);
        setAnalysis(result);
        setIsAnalyzing(false);

        setTimeout(() => {
          window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth",
          });
        }, 100);
      }, 600);
    } catch {
      setFetchError("网络错误，请稍后重试");
      setIsAnalyzing(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    setAnalysis(null);
    setFetchError(null);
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
          <SongInput
            onSubmit={handleSubmit}
            onUrlSubmit={handleUrlSubmit}
            isAnalyzing={false}
            mode={mode}
            onModeChange={setMode}
            fetchError={fetchError}
          />
        )}

        {isAnalyzing && mode === "text" && (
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

        {isAnalyzing && mode === "url" && (
          <div className="w-full max-w-lg mx-auto flex flex-col items-center justify-center py-20 animate-fade-in">
            {/* 抓取动画 */}
            <div className="relative w-20 h-20 mb-6">
              <div
                className="absolute inset-0 rounded-full border-2 border-neon-cyan/30 
                            animate-ping"
              />
              <div
                className="absolute inset-2 rounded-full border-2 border-neon-pink/40 
                            animate-spin"
                style={{ animationDuration: "3s" }}
              />
              <div
                className="absolute inset-4 rounded-full bg-surface flex items-center justify-center"
              >
                <span className="text-2xl animate-pulse">🌐</span>
              </div>
            </div>

            <p className="text-text-secondary text-sm font-mono mb-1">
              正在抓取歌单数据...
            </p>
            <p className="text-muted/50 text-xs font-mono">
              服务器端请求 · 正在解析 · 请稍候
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
          <span>PLAYLIST ROAST v0.2</span>
          <span className="text-muted/20">·</span>
          <span>支持文本粘贴 & 网易云链接</span>
        </div>
      </footer>
    </div>
  );
}
