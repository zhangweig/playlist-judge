"use client";

import { PlaylistAnalysis } from "@/lib/analyzePlaylist";
import StyleTag from "./StyleTag";
import { useRef, useCallback } from "react";

interface ShareCardProps {
  analysis: PlaylistAnalysis;
}

export default function ShareCard({ analysis }: ShareCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleScreenshot = useCallback(async () => {
    // 使用原生方式提示用户截图
    // 移动端可以长按截图，桌面端用浏览器截图工具
    const card = cardRef.current;
    if (!card) return;

    // 尝试使用 Web Share API + Canvas（如果可用）
    try {
      // 简单提示
      const msg =
        "请长按卡片保存截图，或使用系统截图工具截取此卡片区域。";
      if (navigator.share) {
        await navigator.share({
          title: "歌单判官 - 我的诊断结果",
          text: `🎧 我的歌单诊断结果：${analysis.title}\n\n${analysis.comment}`,
        });
      } else {
        alert(msg);
      }
    } catch {
      // 用户取消分享，忽略
    }
  }, [analysis]);

  return (
    <div className="share-card-wrapper" ref={cardRef}>
      {/* VHS 时间码装饰 */}
      <div className="flex items-center justify-between px-5 pt-4">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-neon-pink animate-pulse" />
          <span className="text-[10px] text-neon-pink/60 font-mono tracking-wider">
            REC
          </span>
        </div>
        <div className="text-[10px] text-muted/40 font-mono">
          {new Date().toLocaleDateString("zh-CN", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
          })}
        </div>
      </div>

      {/* 主内容 */}
      <div className="px-6 py-5">
        {/* App 标识 */}
        <div className="flex items-center justify-between mb-5">
          <span className="text-[11px] text-muted/50 font-mono tracking-[0.15em] uppercase">
            Playlist Roast · 歌单判官
          </span>
          <span className="text-[10px] text-neon-pink/40 font-mono">
            #{analysis.songs.length} tracks
          </span>
        </div>

        {/* 称号 - 大字 */}
        <div className="mb-4">
          <h2
            className="text-2xl font-display font-bold leading-tight vhs-shift"
            style={{ color: "#FF2D95" }}
          >
            {analysis.title}
          </h2>
        </div>

        {/* 分隔线 */}
        <div className="h-px bg-gradient-to-r from-neon-pink/30 via-border to-transparent mb-4" />

        {/* 点评 */}
        <div className="mb-5 relative">
          <p className="text-text-secondary text-sm leading-relaxed pl-3 border-l-2 border-neon-cyan/30">
            {analysis.comment}
          </p>
        </div>

        {/* 风格标签 */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {analysis.styleTags.map((tag, i) => (
            <StyleTag key={tag} tag={tag} index={i} />
          ))}
        </div>

        {/* VHS 底部装饰线 */}
        <div className="flex items-center gap-2">
          <div className="flex-1 h-[2px] bg-gradient-to-r from-neon-pink/40 via-neon-purple/20 to-transparent rounded-full" />
          <div className="flex items-center gap-1">
            {["▮", "▮", "▮", "▯"].map((c, i) => (
              <span
                key={i}
                className="text-[8px] text-muted/30 font-mono"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 底部水印 */}
      <div className="px-6 pb-4 flex items-center justify-between">
        <span className="text-[9px] text-muted/30 font-mono">
          playlist-judge.vercel.app
        </span>
        <span className="text-[9px] text-muted/30 font-mono">
          MADE WITH ❤️‍🔥 + 偏见
        </span>
      </div>

      {/* 截图提示 */}
      <div className="px-6 pb-4">
        <button
          onClick={handleScreenshot}
          className="w-full py-2 rounded-lg text-xs font-mono
                     bg-void/50 border border-dashed border-border/50
                     text-muted/50 hover:border-neon-pink/30 hover:text-neon-pink/60
                     transition-all duration-200"
        >
          长按此卡片保存截图 · 或点击分享
        </button>
      </div>
    </div>
  );
}
