import { NextRequest, NextResponse } from "next/server";
import { fetchPlaylistFromUrl } from "@/lib/parsePlaylistUrl";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");

  if (!url) {
    return NextResponse.json(
      { success: false, error: "缺少 url 参数" },
      { status: 400 }
    );
  }

  // 简单校验
  if (!url.match(/^https?:\/\//)) {
    return NextResponse.json(
      { success: false, error: "请输入完整的链接（以 http:// 或 https:// 开头）" },
      { status: 400 }
    );
  }

  try {
    const result = await fetchPlaylistFromUrl(url);
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "服务器错误";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
