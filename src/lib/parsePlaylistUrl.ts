/**
 * 歌单链接解析器
 *
 * 支持：
 * - 网易云音乐歌单链接（多种 API 策略兜底）
 * - 后续可扩展 QQ 音乐、纯文本链接等
 */

// ============================================================
// 类型定义
// ============================================================

export interface ParsedSongFromUrl {
  artist: string;
  title: string;
}

export interface FetchPlaylistResult {
  success: boolean;
  songs: ParsedSongFromUrl[];
  playlistTitle: string;
  matchedPlatform: string | null;
  error?: string;
}

// ============================================================
// 平台检测 & ID 提取
// ============================================================

const NETEASE_PLAYLIST_PATTERNS = [
  /\/\/music\.163\.com\/#\/playlist\?id=(\d+)/,
  /\/\/music\.163\.com\/playlist\?(?:.*&)?id=(\d+)/,
  /\/\/music\.163\.com\/playlist\/(\d+)/,
  /\/\/163cn\.tv\/([a-zA-Z0-9]+)/,
];

export function extractPlaylistId(url: string): {
  platform: string;
  id: string;
} | null {
  for (const pattern of NETEASE_PLAYLIST_PATTERNS) {
    const match = url.match(pattern);
    if (match) {
      return { platform: "netease", id: match[1] };
    }
  }
  return null;
}

// ============================================================
// 网易云音乐解析
// ============================================================

interface NetEaseTrack {
  name: string;
  ar: Array<{ name: string }>;
}

/**
 * 公共请求头
 */
function getHeaders(cookie?: string): Record<string, string> {
  const headers: Record<string, string> = {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
      "(KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
    Accept: "*/*",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
    "Accept-Encoding": "gzip, deflate, br",
    Connection: "keep-alive",
    Referer: "https://music.163.com/",
    Origin: "https://music.163.com",
  };
  if (cookie) {
    headers["Cookie"] = cookie;
  }
  return headers;
}

/**
 * 格式化为统一输出
 */
function formatTracks(tracks: NetEaseTrack[]): ParsedSongFromUrl[] {
  return tracks.map((t) => ({
    artist: (t.ar || []).map((a) => a.name).join(" / "),
    title: t.name,
  }));
}

/**
 * 策略 1：经典 API（无需登录）
 * GET https://music.163.com/api/playlist/detail?id=xxx
 */
async function tryLegacyApi(
  playlistId: string
): Promise<{ songs: ParsedSongFromUrl[]; playlistTitle: string } | null> {
  try {
    const res = await fetch(
      `https://music.163.com/api/playlist/detail?id=${playlistId}`,
      { headers: getHeaders() }
    );
    if (!res.ok) return null;

    const data = await res.json();
    if (data.code !== 200) {
      console.log(
        `[API v1] Returned code ${data.code}, ` +
        `message: ${data.message || "none"}`
      );
      return null;
    }

    const playlist = data.result || data.playlist;
    const tracks: NetEaseTrack[] = playlist?.tracks || [];
    if (!tracks.length) return null;

    return {
      songs: formatTracks(tracks),
      playlistTitle: playlist?.name || "网易云歌单",
    };
  } catch (e) {
    console.log("[API v1] Error:", (e as Error).message);
    return null;
  }
}

/**
 * 策略 2：新版 v6 API
 * POST https://music.163.com/api/v6/playlist/detail
 */
async function tryV6Api(
  playlistId: string
): Promise<{ songs: ParsedSongFromUrl[]; playlistTitle: string } | null> {
  try {
    const res = await fetch(
      "https://music.163.com/api/v6/playlist/detail",
      {
        method: "POST",
        headers: {
          ...getHeaders(),
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `id=${playlistId}&n=1000`,
      }
    );
    if (!res.ok) return null;

    const data = await res.json();
    if (data.code !== 200) {
      console.log(
        `[API v6] Returned code ${data.code}, ` +
        `message: ${data.message || "none"}`
      );
      return null;
    }

    const playlist = data.playlist;
    const tracks: NetEaseTrack[] = playlist?.tracks || [];
    if (!tracks.length) return null;

    return {
      songs: formatTracks(tracks),
      playlistTitle: playlist?.name || "网易云歌单",
    };
  } catch (e) {
    console.log("[API v6] Error:", (e as Error).message);
    return null;
  }
}

/**
 * 策略 3：页面 HTML 解析
 * 部分旧版页面仍然有 song-list-pre-data
 */
async function tryHtmlParsing(
  playlistId: string
): Promise<{ songs: ParsedSongFromUrl[]; playlistTitle: string } | null> {
  try {
    const res = await fetch(
      `https://music.163.com/playlist?id=${playlistId}`,
      {
        headers: getHeaders(),
        redirect: "follow",
      }
    );
    if (!res.ok) return null;

    const html = await res.text();

    // 尝试匹配 song-list-pre-data
    const preDataMatch = html.match(
      /<textarea[^>]*id="song-list-pre-data"[^>]*>([^<]*)<\/textarea>/i
    );
    if (preDataMatch?.[1]) {
      const raw = preDataMatch[1];
      const decoded = raw
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)));
      const data = JSON.parse(decoded);
      const tracks = data?.track || data?.tracks;
      if (tracks?.length) {
        return {
          songs: formatTracks(tracks),
          playlistTitle: "网易云歌单",
        };
      }
    }

    return null;
  } catch (e) {
    console.log("[HTML] Error:", (e as Error).message);
    return null;
  }
}

/**
 * 获取网易云歌单——主函数
 *
 * 策略（按顺序尝试，任一成功即返回）：
 * 1. 新版 v6 API（POST，成功率最高）
 * 2. 经典 API（GET，兼容性好）
 * 3. 页面 HTML 解析（兜底）
 */
async function fetchNetEasePlaylist(
  playlistId: string
): Promise<{ songs: ParsedSongFromUrl[]; playlistTitle: string }> {
  const strategies = [
    { name: "v6", fn: () => tryV6Api(playlistId) },
    { name: "legacy", fn: () => tryLegacyApi(playlistId) },
    { name: "html", fn: () => tryHtmlParsing(playlistId) },
  ];

  let lastError = "";

  for (const { name, fn } of strategies) {
    try {
      console.log(`[Fetch] Trying strategy: ${name}...`);
      const result = await fn();
      if (result && result.songs.length > 0) {
        console.log(
          `[Fetch] Strategy ${name} succeeded: ${result.songs.length} songs`
        );
        return result;
      }
      console.log(`[Fetch] Strategy ${name} returned no results`);
    } catch (e) {
      lastError = (e as Error).message;
      console.log(`[Fetch] Strategy ${name} failed:`, lastError);
    }
  }

  // 所有策略都失败了，给出友好提示
  throw new Error(
    "无法读取此歌单。可能原因：\n" +
    "① 歌单未公开（请确保是公开歌单）\n" +
    "② 服务器 IP 被网易云限制（境外服务器常见）\n" +
    "③ 链接格式不正确\n\n" +
    "建议：切换到「粘贴文本」模式，手动粘贴歌曲列表"
  );
}

// ============================================================
// 公开接口
// ============================================================

/**
 * 根据 URL 获取歌单歌曲列表
 */
export async function fetchPlaylistFromUrl(
  url: string
): Promise<FetchPlaylistResult> {
  // 1. 检测平台
  const extracted = extractPlaylistId(url);
  if (!extracted) {
    return {
      success: false,
      songs: [],
      playlistTitle: "",
      matchedPlatform: null,
      error:
        "无法识别此链接。目前仅支持网易云音乐歌单链接（music.163.com）",
    };
  }

  try {
    if (extracted.platform === "netease") {
      const result = await fetchNetEasePlaylist(extracted.id);
      return {
        success: true,
        songs: result.songs,
        playlistTitle: result.playlistTitle,
        matchedPlatform: "netease",
      };
    }

    return {
      success: false,
      songs: [],
      playlistTitle: "",
      matchedPlatform: null,
      error: `暂不支持平台: ${extracted.platform}`,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "未知错误";
    return {
      success: false,
      songs: [],
      playlistTitle: "",
      matchedPlatform: extracted.platform,
      error: message,
    };
  }
}

/**
 * 将解析出的歌曲列表转换为 analyzePlaylist 可用的文本格式
 */
export function songsToPlaylistText(
  songs: ParsedSongFromUrl[]
): string {
  return songs.map((s) => `${s.artist} - ${s.title}`).join("\n");
}
