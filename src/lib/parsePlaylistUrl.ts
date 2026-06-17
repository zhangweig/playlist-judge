/**
 * 歌单链接解析器
 *
 * 支持：
 * - 网易云音乐歌单链接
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
  /\/\/163cn\.tv\/[a-zA-Z0-9]+/,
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
 * 从 HTML 中提取歌单数据
 * 网易云在页面里埋了一个 <textarea id="song-list-pre-data">
 */
function extractSongsFromHtml(html: string): NetEaseTrack[] | null {
  // 匹配 <textarea id="song-list-pre-data"...>...内容...</textarea>
  const preDataMatch = html.match(
    /<textarea[^>]*id="song-list-pre-data"[^>]*>([^<]*)<\/textarea>/i
  );
  if (!preDataMatch?.[1]) return null;

  try {
    const raw = preDataMatch[1]; // HTML实体编码的JSON
    const decoded = raw
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)));
    const data = JSON.parse(decoded);
    return data?.track || data?.tracks || null;
  } catch {
    return null;
  }
}

/**
 * 格式化为统一输出
 */
function formatTracks(tracks: NetEaseTrack[]): ParsedSongFromUrl[] {
  return tracks.map((t) => ({
    artist: (t.ar || [])
      .map((a) => a.name)
      .join(" / "),
    title: t.name,
  }));
}

/**
 * 获取网易云歌单——主函数
 *
 * 策略：
 * 1. 先请求歌单页面 HTML，解析 <textarea id="song-list-pre-data">
 * 2. 如果 HTML 解析失败，尝试 API 接口
 */
async function fetchNetEasePlaylist(
  playlistId: string
): Promise<{ songs: ParsedSongFromUrl[]; playlistTitle: string }> {
  const headers = {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
      "(KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9",
  };

  // ======== 方案 1：解析 HTML 页面 ========
  const pageUrl = `https://music.163.com/playlist?id=${playlistId}`;
  console.log(`[Fetch] Fetching playlist page: ${pageUrl}`);

  const pageRes = await fetch(pageUrl, { headers });
  if (pageRes.ok) {
    const html = await pageRes.text();
    const tracks = extractSongsFromHtml(html);
    if (tracks && tracks.length > 0) {
      return {
        songs: formatTracks(tracks),
        playlistTitle: "网易云歌单",
      };
    }
    console.log("[Fetch] HTML parsing returned no songs, falling back to API");
  }

  // ======== 方案 2：API 接口 ========
  const apiUrl = `https://music.163.com/api/playlist/detail?id=${playlistId}`;
  console.log(`[Fetch] Trying API: ${apiUrl}`);

  const apiRes = await fetch(apiUrl, {
    headers: {
      ...headers,
      Referer: "https://music.163.com/",
    },
  });

  if (!apiRes.ok) {
    throw new Error(
      `网易云 API 请求失败 (HTTP ${apiRes.status})`
    );
  }

  const data = await apiRes.json();
  if (data.code !== 200) {
    throw new Error(`网易云 API 返回异常 (code: ${data.code})`);
  }

  const playlist = data.result || data.playlist;
  const tracks: NetEaseTrack[] = playlist?.tracks || [];

  if (!tracks.length) {
    throw new Error("歌单是空的或者无法读取");
  }

  return {
    songs: formatTracks(tracks),
    playlistTitle: playlist?.name || "网易云歌单",
  };
}

// ============================================================
// 公开接口
// ============================================================

/**
 * 根据 URL 获取歌单歌曲列表
 * 返回可用于 analyzePlaylist 的文本格式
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
