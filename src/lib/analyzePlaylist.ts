/**
 * 歌单分析引擎
 *
 * 输入：用户粘贴的歌单文本
 * 输出：PlaylistAnalysis 包含称号、点评、风格标签等
 */

import { artistTags, songKeywordTags, getTagDisplayName } from "@/data/songTags";
import { titleRules, fallbackTitles, TitleRule } from "@/data/titleRules";
import { getRandomComment } from "@/data/comments";

// ============================================================
// 类型定义
// ============================================================
export interface ParsedSong {
  line: string;
  artist: string;
  title: string;
}

export interface PlaylistAnalysis {
  /** 解析出的歌曲列表 */
  songs: ParsedSong[];
  /** 标签出现次数统计 */
  tagCounts: Record<string, number>;
  /** 按频次排序的标签列表 */
  sortedTags: Array<{ tag: string; count: number }>;
  /** 生成的歌单称号 */
  title: string;
  /** 辛辣点评 */
  comment: string;
  /** 匹配到的称号规则（调试用） */
  matchedRule: TitleRule | null;
  /** 展示用的风格标签 */
  styleTags: string[];
}

// ============================================================
// 工具函数
// ============================================================

/**
 * 清洗文本，去掉多余空格和标点
 */
function normalize(str: string): string {
  return str
    .toLowerCase()
    .replace(/[·•·∙]/g, "·")
    .replace(/[（(]/g, "(")
    .replace(/[）)]/g, ")")
    .replace(/[【\[]/g, "[")
    .replace(/[】\]]/g, "]")
    .replace(/[「『]/g, '"')
    .replace(/[」』]/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * 检查字符串是否包含关键词（忽略大小写）
 */
function containsKeyword(text: string, keyword: string): boolean {
  return normalize(text).includes(normalize(keyword));
}

// ============================================================
// 文本解析
// ============================================================

/**
 * 解析一行文本，提取歌手和歌名
 * 支持格式：
 *   "歌手 - 歌名"
 *   "歌名 - 歌手"
 *   "歌手 — 歌名"（全角破折号）
 *   "歌名 歌手"（空格分隔）
 *   "歌名 by 歌手"
 */
function parseLine(line: string): ParsedSong | null {
  const trimmed = line.trim();
  if (!trimmed) return null;

  // 跳过明显不是歌曲的行
  const skipPatterns = [
    /^[0-9一二三四五六七八九十]+[\.、．]/,
    /^(歌单|我的|收藏|喜欢|播放|推荐)/,
    /^(分享|来源|来自|via)/i,
    /^[-—–=]{3,}$/,
  ];
  if (skipPatterns.some((p) => p.test(trimmed))) {
    return null;
  }

  // 尝试 "xx by xx" 格式
  const byMatch = trimmed.match(/^(.+?)\s+by\s+(.+)$/i);
  if (byMatch) {
    return { line: trimmed, title: byMatch[1].trim(), artist: byMatch[2].trim() };
  }

  // 尝试各种分隔符
  const separators = [" - ", " — ", " – ", " – ", "　-　", "\t"];
  for (const sep of separators) {
    if (trimmed.includes(sep)) {
      const parts = trimmed.split(sep);
      if (parts.length >= 2) {
        const left = parts[0].trim();
        const right = parts.slice(1).join(sep).trim();
        // 判断哪边是歌手：优先匹配已知歌手
        const leftIsArtist = isKnownArtist(left);
        const rightIsArtist = isKnownArtist(right);
        if (leftIsArtist && !rightIsArtist) {
          return { line: trimmed, artist: left, title: right };
        }
        if (rightIsArtist && !leftIsArtist) {
          return { line: trimmed, artist: right, title: left };
        }
        // 默认：左边歌手、右边歌名
        return { line: trimmed, artist: left, title: right };
      }
    }
  }

  // 尝试空格分隔（但要求至少看起来像合理长度）
  const spaceParts = trimmed.split(/\s{2,}/);
  if (spaceParts.length >= 2) {
    const left = spaceParts[0].trim();
    const right = spaceParts.slice(1).join(" ").trim();
    if (isKnownArtist(left)) {
      return { line: trimmed, artist: left, title: right };
    }
    if (isKnownArtist(right)) {
      return { line: trimmed, artist: right, title: left };
    }
  }

  // 无法解析的行，尝试当作纯歌名或纯歌手
  if (trimmed.length < 60) {
    return { line: trimmed, artist: "", title: trimmed };
  }

  return null;
}

/**
 * 检查是否为已知歌手
 */
function isKnownArtist(name: string): boolean {
  const key = normalize(name);
  // 精确匹配
  if (artistTags[key]) return true;
  // 包含匹配
  for (const artist of Object.keys(artistTags)) {
    if (key.includes(artist) || artist.includes(key)) return true;
  }
  return false;
}

// ============================================================
// 标签匹配
// ============================================================

/**
 * 解析所有歌曲行
 */
export function parsePlaylist(text: string): ParsedSong[] {
  const lines = text.split(/[\n\r]+/);
  const songs: ParsedSong[] = [];
  for (const line of lines) {
    const parsed = parseLine(line);
    if (parsed) {
      songs.push(parsed);
    }
  }
  return songs;
}

/**
 * 从歌曲列表中提取标签频次
 */
function extractTags(songs: ParsedSong[]): Record<string, number> {
  const tagCounts: Record<string, number> = {};

  for (const song of songs) {
    // 1. 匹配歌手标签
    const artistKey = normalize(song.artist);
    if (artistTags[artistKey]) {
      for (const tag of artistTags[artistKey]) {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      }
    } else {
      // 模糊匹配歌手
      for (const [artist, tags] of Object.entries(artistTags)) {
        if (containsKeyword(song.artist, artist)) {
          for (const tag of tags) {
            tagCounts[tag] = (tagCounts[tag] || 0) + 1;
          }
        }
      }
    }

    // 2. 匹配歌名关键词标签
    for (const [keyword, tags] of Object.entries(songKeywordTags)) {
      if (containsKeyword(song.title, keyword)) {
        for (const tag of tags) {
          tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        }
      }
    }

    // 3. 整行文本也做一次关键词匹配（有些信息可能在整行里）
    const fullLine = normalize(song.line);
    for (const [keyword, tags] of Object.entries(songKeywordTags)) {
      if (fullLine.includes(normalize(keyword))) {
        for (const tag of tags) {
          tagCounts[tag] = (tagCounts[tag] || 0) + 0.5; // 半权重避免重复计算
        }
      }
    }
  }

  return tagCounts;
}

// ============================================================
// 称号匹配
// ============================================================

/**
 * 计算规则匹配分数
 */
function scoreRule(rule: TitleRule, tagCounts: Record<string, number>): number {
  let score = 0;

  // 必须标签全部命中
  for (const tag of rule.requiredTags) {
    if (!tagCounts[tag] || tagCounts[tag] <= 0) {
      return -1; // 必须标签未命中，直接淘汰
    }
    score += tagCounts[tag] * 3; // 必须标签权重 x3
  }

  // 加分标签
  for (const tag of rule.optionalTags) {
    if (tagCounts[tag]) {
      score += tagCounts[tag] * 2;
    }
  }

  // 总标签数越多，分数越高
  score += Object.values(tagCounts).reduce((a, b) => a + b, 0) * 0.1;

  return score;
}

/**
 * 从标签统计中生成称号
 */
function generateTitle(tagCounts: Record<string, number>): {
  title: string;
  matchedRule: TitleRule | null;
} {
  let bestRule: TitleRule | null = null;
  let bestScore = -1;

  for (const rule of titleRules) {
    const score = scoreRule(rule, tagCounts);
    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  if (bestRule) {
    const title = bestRule.titles[Math.floor(Math.random() * bestRule.titles.length)];
    return { title, matchedRule: bestRule };
  }

  // 兜底
  const fallback = fallbackTitles[Math.floor(Math.random() * fallbackTitles.length)];
  return { title: fallback, matchedRule: null };
}

/**
 * 提取风格标签（用于展示在卡片上）
 */
function extractStyleTags(
  tagCounts: Record<string, number>,
  matchedRule: TitleRule | null,
  count: number = 5
): string[] {
  const excludeTags = new Set([
    "城市叙事", // 太泛
  ]);

  const sorted = Object.entries(tagCounts)
    .filter(([tag, c]) => c > 0 && !excludeTags.has(tag))
    .sort((a, b) => b[1] - a[1]);

  // 取前 N 个，但确保匹配规则的标签优先出现
  const result: string[] = [];

  // 先加入规则相关的标签
  if (matchedRule) {
    const ruleTags = [...matchedRule.requiredTags, ...matchedRule.optionalTags];
    const ruleSet = new Set(ruleTags);
    for (const [tag] of sorted) {
      if (ruleSet.has(tag) && !result.includes(tag)) {
        result.push(tag);
        if (result.length >= count) break;
      }
    }
  }

  // 补充高频标签
  for (const [tag] of sorted) {
    if (!result.includes(tag)) {
      result.push(tag);
      if (result.length >= count) break;
    }
  }

  return result.map(getTagDisplayName);
}

// ============================================================
// 主分析函数
// ============================================================

/**
 * 分析歌单，返回完整分析结果
 */
export function analyzePlaylist(text: string): PlaylistAnalysis {
  // 1. 解析歌曲
  const songs = parsePlaylist(text);

  // 2. 提取标签
  const tagCounts = extractTags(songs);

  // 3. 生成称号
  const { title, matchedRule } = generateTitle(tagCounts);

  // 4. 获取点评
  const commentCategory = matchedRule?.commentCategory || "_fallback";
  const comment = getRandomComment(commentCategory);

  // 5. 提取风格标签
  const styleTags = extractStyleTags(tagCounts, matchedRule);

  // 6. 排序标签
  const sortedTags = Object.entries(tagCounts)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([tag, count]) => ({ tag: getTagDisplayName(tag), count }));

  return {
    songs,
    tagCounts,
    sortedTags,
    title,
    comment,
    matchedRule,
    styleTags,
  };
}
