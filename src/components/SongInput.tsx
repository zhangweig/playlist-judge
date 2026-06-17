"use client";

import { useState, useRef, useEffect } from "react";

interface SongInputProps {
  onSubmit: (text: string) => void;
  isAnalyzing: boolean;
}

const EXAMPLE_PLAYLISTS = [
  {
    label: "CDC 说唱",
    text: `马思唯 - 崂山道士
Higher Brothers - Made in China
TY. - 凹造型
谢帝 - 老子明天不上班
KnowKnow - R&B All Night
PSY.P - 街头艺术家
Melo - Born Like This`,
  },
  {
    label: "深夜 emo 摇滚",
    text: `草东没有派对 - 山海
万能青年旅店 - 杀死那个石家庄人
deca joins - 海浪
康士坦的变化球 - 美好的事可不可以发生在我身上
刺猬 - 火车驶向云外，梦安魂于九霄
新裤子 - 没有理想的人不伤心`,
  },
  {
    label: "文艺民谣",
    text: `赵雷 - 成都
宋冬野 - 董小姐
陈粒 - 奇妙能力歌
马頔 - 南山南
房东的猫 - 云烟成雨
陈鸿宇 - 理想三旬`,
  },
];

export default function SongInput({ onSubmit, isAnalyzing }: SongInputProps) {
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 自动调整高度
  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = Math.min(el.scrollHeight, 320) + "px";
    }
  }, [text]);

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Ctrl+Enter 提交
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const fillExample = (exampleText: string) => {
    setText(exampleText);
    textareaRef.current?.focus();
  };

  return (
    <div className="w-full max-w-lg mx-auto animate-fade-in">
      {/* 标签切换区 */}
      <div className="flex items-center justify-center gap-2 mb-5 flex-wrap">
        <span className="text-xs text-muted tracking-wider uppercase font-mono">
          试试这些→
        </span>
        {EXAMPLE_PLAYLISTS.map((ex) => (
          <button
            key={ex.label}
            onClick={() => fillExample(ex.text)}
            className="px-3 py-1.5 text-xs font-mono text-text-secondary bg-surface 
                       border border-border rounded-full hover:border-neon-pink/40 
                       hover:text-neon-pink transition-all duration-200
                       active:scale-95 whitespace-nowrap"
          >
            {ex.label}
          </button>
        ))}
      </div>

      {/* 文本输入区 */}
      <div className="relative group">
        {/* 边框发光 */}
        <div
          className="absolute -inset-[1.5px] rounded-xl bg-gradient-to-r from-neon-pink/30 
                        via-neon-purple/20 to-neon-cyan/30 opacity-0 group-focus-within:opacity-100 
                        group-hover:opacity-60 transition-opacity duration-500 blur-[2px]"
        />

        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`粘贴你的歌单……\n\n格式示例：\n马思唯 - 崂山道士\n草东没有派对 - 山海\n赵雷 - 成都\n\n支持格式：歌手 - 歌名 / 歌名 - 歌手`}
          className="relative w-full min-h-[160px] max-h-[320px] px-5 py-4 
                     bg-surface/90 backdrop-blur-sm rounded-xl
                     text-text-primary text-sm leading-relaxed
                     border border-border/80
                     placeholder:text-muted/50 placeholder:text-sm
                     focus:outline-none focus:border-neon-pink/40
                     resize-none transition-all duration-300
                     font-mono"
          disabled={isAnalyzing}
        />

        {/* 底部提示 */}
        <div className="absolute bottom-3 right-4 text-[10px] text-muted/40 font-mono">
          Ctrl + Enter 发送
        </div>
      </div>

      {/* 按钮 */}
      <div className="mt-5 flex justify-center">
        <button
          onClick={handleSubmit}
          disabled={!text.trim() || isAnalyzing}
          className="relative px-8 py-3.5 rounded-xl font-bold text-base tracking-wider
                     bg-gradient-to-r from-neon-pink to-neon-purple
                     text-white shadow-lg shadow-neon-pink/20
                     hover:shadow-neon-pink/40 hover:scale-[1.02]
                     active:scale-95 transition-all duration-300
                     disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100
                     disabled:hover:shadow-neon-pink/20
                     overflow-hidden group/btn"
        >
          {/* 按钮光效 */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 
                         -translate-x-full group-hover/btn:translate-x-full transition-transform 
                         duration-700 pointer-events-none"
          />

          {isAnalyzing ? (
            <span className="flex items-center gap-2">
              <span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              诊断中...
            </span>
          ) : (
            <span>🔍 开始诊断</span>
          )}
        </button>
      </div>

      {/* 小字提示 */}
      <p className="text-center text-[10px] text-muted/40 mt-3 font-mono">
        无需登录 · 无需API · 一切计算在你浏览器里完成
      </p>
    </div>
  );
}
